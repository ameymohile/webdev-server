import model from "./model";
import { v4 as uuidv4 } from "uuid";
export default function QuizzesDao() {
  const findQuizzesForCourse = (courseId) => model.find({ course: courseId });
  const findPublishedQuizzesForCourse = (courseId) =>
    model.find({ course: courseId, published: true });
  const findQuizById = (quizId) => model.findById(quizId);
  const createQuiz = (quiz) => model.create({ ...quiz, _id: uuidv4() });
  const updateQuiz = (quizId, updates) =>
    model.findByIdAndUpdate(quizId, { $set: updates }, { returnDocument: "after" });
  const deleteQuiz = (quizId) => model.deleteOne({ _id: quizId });
  return {
    findQuizzesForCourse,
    findPublishedQuizzesForCourse,
    findQuizById,
    createQuiz,
    updateQuiz,
    deleteQuiz,
  };
}
