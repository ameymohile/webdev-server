import model from "./model";
import { v4 as uuidv4 } from "uuid";
export default function AssignmentsDao() {
  const findAssignmentsForCourse = (courseId) =>
    model.find({ course: courseId });
  const createAssignment = (assignment) =>
    model.create({ ...assignment, _id: uuidv4() });
  const updateAssignment = (assignmentId, updates) =>
    model.findByIdAndUpdate(assignmentId, { $set: updates }, { returnDocument: "after" });
  const deleteAssignment = (assignmentId) =>
    model.deleteOne({ _id: assignmentId });
  return {
    findAssignmentsForCourse,
    createAssignment,
    updateAssignment,
    deleteAssignment,
  };
}
