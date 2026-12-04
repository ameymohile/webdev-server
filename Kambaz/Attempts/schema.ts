import mongoose from "mongoose";
const attemptSchema = new mongoose.Schema({
  _id: String,
  quiz: { type: String, ref: "QuizModel" },
  user: { type: String, ref: "UserModel" },
  // question id -> what the student picked or typed
  answers: { type: Map, of: mongoose.Schema.Types.Mixed },
  // question id -> got it right or not
  results: { type: Map, of: Boolean },
  score: Number,
  total: Number,
  number: Number,
  submittedAt: { type: Date, default: Date.now },
},
{ collection: "attempts" });
export default attemptSchema;
