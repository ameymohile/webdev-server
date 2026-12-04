import mongoose from "mongoose";
const choiceSchema = new mongoose.Schema({
  _id: String,
  text: String,
  correct: { type: Boolean, default: false },
});
const questionSchema = new mongoose.Schema({
  _id: String,
  type: { type: String, enum: ["MC", "TF", "FILL"], default: "MC" },
  title: String,
  points: { type: Number, default: 1 },
  question: String,
  choices: [choiceSchema],
  // only used by true/false questions
  correct: { type: Boolean, default: true },
  // accepted answers for fill in the blank
  answers: [String],
});
const quizSchema = new mongoose.Schema({
  _id: String,
  course: String,
  title: { type: String, default: "New Quiz" },
  description: { type: String, default: "" },
  quizType: { type: String, default: "Graded Quiz" },
  assignmentGroup: { type: String, default: "Quizzes" },
  shuffleAnswers: { type: Boolean, default: true },
  timeLimit: { type: Number, default: 20 },
  multipleAttempts: { type: Boolean, default: false },
  howManyAttempts: { type: Number, default: 1 },
  showCorrectAnswers: { type: String, default: "Immediately" },
  accessCode: { type: String, default: "" },
  oneQuestionAtATime: { type: Boolean, default: true },
  webcamRequired: { type: Boolean, default: false },
  lockQuestionsAfterAnswering: { type: Boolean, default: false },
  // same as assignments, strings keep the date inputs simple
  due: String,
  available: String,
  until: String,
  published: { type: Boolean, default: false },
  questions: [questionSchema],
},
{ collection: "quizzes" });
export default quizSchema;
