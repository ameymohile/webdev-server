import model from "./model";
import { v4 as uuidv4 } from "uuid";
export default function AttemptsDao() {
  const countAttempts = (quizId, userId) =>
    model.countDocuments({ quiz: quizId, user: userId });
  const findLastAttempt = (quizId, userId) =>
    model.findOne({ quiz: quizId, user: userId }).sort({ number: -1 });
  const createAttempt = (attempt) => model.create({ ...attempt, _id: uuidv4() });
  const deleteAttemptsForQuiz = (quizId) => model.deleteMany({ quiz: quizId });
  return { countAttempts, findLastAttempt, createAttempt, deleteAttemptsForQuiz };
}
