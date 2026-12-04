import QuizzesDao from "./dao";
import AttemptsDao from "../Attempts/dao";
export default function QuizRoutes(app) {
  const dao = QuizzesDao();
  const attemptsDao = AttemptsDao();
  // only faculty (and admins) can build quizzes or see the answer key
  const isFaculty = (req) =>
    ["FACULTY", "ADMIN"].includes(req.session["currentUser"]?.role);
  // students get the questions but not the answers
  const hideAnswers = (quiz) => {
    const copy = quiz.toObject();
    // they only need to know a code is needed, not what it is
    copy.accessCode = copy.accessCode ? "required" : "";
    copy.questions = copy.questions.map((q) => ({
      ...q,
      correct: undefined,
      answers: [],
      choices: q.choices.map((c) => ({ _id: c._id, text: c.text })),
    }));
    return copy;
  };
  const findQuizzesForCourse = async (req, res) => {
    const { courseId } = req.params;
    if (!isFaculty(req)) {
      const quizzes = await dao.findPublishedQuizzesForCourse(courseId);
      res.json(quizzes.map(hideAnswers));
      return;
    }
    res.json(await dao.findQuizzesForCourse(courseId));
  };
  const findQuizById = async (req, res) => {
    const quiz = await dao.findQuizById(req.params.quizId);
    if (!quiz) {
      res.status(404).json({ message: "Quiz not found" });
      return;
    }
    if (isFaculty(req)) {
      res.json(quiz);
      return;
    }
    // students shouldn't be able to open a draft even with the link
    if (!quiz.published) {
      res.status(404).json({ message: "Quiz not found" });
      return;
    }
    res.json(hideAnswers(quiz));
  };
  const createQuiz = async (req, res) => {
    if (!isFaculty(req)) {
      res.sendStatus(403);
      return;
    }
    const quiz = await dao.createQuiz({ ...req.body, course: req.params.courseId });
    res.json(quiz);
  };
  const updateQuiz = async (req, res) => {
    if (!isFaculty(req)) {
      res.sendStatus(403);
      return;
    }
    res.json(await dao.updateQuiz(req.params.quizId, req.body));
  };
  const deleteQuiz = async (req, res) => {
    if (!isFaculty(req)) {
      res.sendStatus(403);
      return;
    }
    await attemptsDao.deleteAttemptsForQuiz(req.params.quizId);
    res.send(await dao.deleteQuiz(req.params.quizId));
  };
  app.get("/api/courses/:courseId/quizzes", findQuizzesForCourse);
  app.post("/api/courses/:courseId/quizzes", createQuiz);
  app.get("/api/quizzes/:quizId", findQuizById);
  app.put("/api/quizzes/:quizId", updateQuiz);
  app.delete("/api/quizzes/:quizId", deleteQuiz);
}
