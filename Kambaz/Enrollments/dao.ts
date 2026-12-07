import model from "./model";
export default function EnrollmentsDao() {
  function findEnrollmentsForUser(userId) {
    return model.find({ user: userId });
  }
  async function findCoursesForUser(userId) {
    const enrollments = await model.find({ user: userId }).populate("course");
    // skip enrollments whose course no longer exists
    return enrollments.map((enrollment) => enrollment.course).filter(Boolean);
  }
  async function findUsersForCourse(courseId) {
    const enrollments = await model.find({ course: courseId }).populate("user");
    // skip enrollments whose user got deleted
    return enrollments.map((enrollment) => enrollment.user).filter(Boolean);
  }
  function enrollUserInCourse(userId, courseId) {
    return model.create({
      user: userId,
      course: courseId,
      _id: `${userId}-${courseId}`,
    });
  }
  function unenrollUserFromCourse(user, course) {
    return model.deleteOne({ user, course });
  }
  function unenrollAllUsersFromCourse(courseId) {
    return model.deleteMany({ course: courseId });
  }
  function unenrollUserFromAllCourses(userId) {
    return model.deleteMany({ user: userId });
  }
  return {
    findEnrollmentsForUser, findCoursesForUser, findUsersForCourse,
    enrollUserInCourse, unenrollUserFromCourse, unenrollAllUsersFromCourse,
    unenrollUserFromAllCourses,
  };
}
