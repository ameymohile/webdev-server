import mongoose from "mongoose";
const assignmentSchema = new mongoose.Schema({
  _id: String,
  title: String,
  course: String,
  description: String,
  points: Number,
  // dates stay strings so the editor date inputs keep working
  due: String,
  available: String,
  until: String,
},
{ collection: "assignments" });
export default assignmentSchema;
