import EnrollmentsDao from "./dao";
export default function EnrollmentRoutes(app) {
  const dao = EnrollmentsDao();
  const userIdFor = (req, res) => {
    const { uid } = req.params;
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return null;
    }
    if (uid === "current" || uid === currentUser._id) return currentUser._id;
    // only staff can look at or change someone else's enrollments
    if (currentUser.role === "STUDENT") {
      res.sendStatus(403);
      return null;
    }
    return uid;
  };
  const findEnrollmentsForUser = async (req, res) => {
    const userId = userIdFor(req, res);
    if (!userId) return;
    res.json(await dao.findEnrollmentsForUser(userId));
  };
  const enrollUserInCourse = async (req, res) => {
    const userId = userIdFor(req, res);
    if (!userId) return;
    const status = await dao.enrollUserInCourse(userId, req.params.cid);
    res.send(status);
  };
  const unenrollUserFromCourse = async (req, res) => {
    const userId = userIdFor(req, res);
    if (!userId) return;
    const status = await dao.unenrollUserFromCourse(userId, req.params.cid);
    res.send(status);
  };
  app.get("/api/users/:uid/enrollments", findEnrollmentsForUser);
  app.post("/api/users/:uid/courses/:cid", enrollUserInCourse);
  app.delete("/api/users/:uid/courses/:cid", unenrollUserFromCourse);
}
