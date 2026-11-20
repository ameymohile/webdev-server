import EnrollmentsDao from "./dao";
export default function EnrollmentRoutes(app, db) {
  const dao = EnrollmentsDao(db);
  const userIdFor = (req, res) => {
    const { uid } = req.params;
    if (uid !== "current") return uid;
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return null;
    }
    return currentUser._id;
  };
  const findEnrollmentsForUser = (req, res) => {
    const userId = userIdFor(req, res);
    if (!userId) return;
    res.json(dao.findEnrollmentsForUser(userId));
  };
  const enrollIntoCourse = (req, res) => {
    const userId = userIdFor(req, res);
    if (!userId) return;
    dao.enrollUserInCourse(userId, req.params.cid);
    res.sendStatus(200);
  };
  const unenrollFromCourse = (req, res) => {
    const userId = userIdFor(req, res);
    if (!userId) return;
    dao.unenrollUserFromCourse(userId, req.params.cid);
    res.sendStatus(200);
  };
  app.get("/api/users/:uid/enrollments", findEnrollmentsForUser);
  app.post("/api/users/:uid/courses/:cid", enrollIntoCourse);
  app.delete("/api/users/:uid/courses/:cid", unenrollFromCourse);
}
