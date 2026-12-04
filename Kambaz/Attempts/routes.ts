import AttemptsDao from "./dao";
import QuizzesDao from "../Quizzes/dao";
import grade from "./grade";
export default function AttemptRoutes(app) {
  const dao = AttemptsDao();
  const quizzesDao = QuizzesDao();
  const allowedAttempts = (quiz) =>
    quiz.multipleAttempts ? quiz.howManyAttempts : 1;
  // dates are YYYY-MM-DD strings, so plain string compare works
  const isOpen = (quiz) => {
    const today = new Date().toLocaleDateString("en-CA");
    if (quiz.available && today < quiz.available) return false;
    if (quiz.until && today > quiz.until) return false;
    return true;
  };
  const submitAttempt = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const quiz = await quizzesDao.findQuizById(req.params.quizId);
    if (!quiz || !quiz.published) {
      res.status(404).json({ message: "Quiz not found" });
      return;
    }
    if (!isOpen(quiz)) {
      res.status(403).json({ message: "This quiz is not open right now" });
      return;
    }
    if (quiz.accessCode && req.body.accessCode !== quiz.accessCode) {
      res.status(403).json({ message: "Wrong access code" });
      return;
    }
    const count = await dao.countAttempts(quiz._id, currentUser._id);
    if (count >= allowedAttempts(quiz)) {
      res.status(403).json({ message: "No attempts left" });
      return;
    }
    const answers = req.body.answers || {};
    const { score, total, results } = grade(quiz, answers);
    const attempt = await dao.createAttempt({
      quiz: quiz._id,
      user: currentUser._id,
      answers,
      results,
      score,
      total,
      number: count + 1,
    });
    res.json(attempt);
  };
  const findLastAttempt = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.json({ attempt: null, count: 0 });
      return;
    }
    const { quizId } = req.params;
    const attempt = await dao.findLastAttempt(quizId, currentUser._id);
    const count = await dao.countAttempts(quizId, currentUser._id);
    res.json({ attempt, count });
  };
  // faculty preview, graded the same way but never saved
  const previewQuiz = async (req, res) => {
    const role = req.session["currentUser"]?.role;
    if (!["FACULTY", "ADMIN"].includes(role)) {
      res.sendStatus(403);
      return;
    }
    const quiz = await quizzesDao.findQuizById(req.params.quizId);
    if (!quiz) {
      res.status(404).json({ message: "Quiz not found" });
      return;
    }
    res.json(grade(quiz, req.body.answers || {}));
  };
  app.post("/api/quizzes/:quizId/attempts", submitAttempt);
  app.get("/api/quizzes/:quizId/attempts/last", findLastAttempt);
  app.post("/api/quizzes/:quizId/preview", previewQuiz);
}
