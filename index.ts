import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import session from "express-session";
import MongoStore from "connect-mongo";
import UserRoutes from "./Kambaz/Users/routes";
import CourseRoutes from "./Kambaz/Courses/routes";
import ModuleRoutes from "./Kambaz/Modules/routes";
import AssignmentRoutes from "./Kambaz/Assignments/routes";
import EnrollmentRoutes from "./Kambaz/Enrollments/routes";
import QuizRoutes from "./Kambaz/Quizzes/routes";
import AttemptRoutes from "./Kambaz/Attempts/routes";
import Hello from "./Hello";
import Lab5 from "./Lab5/index";
import Lab6 from "./Lab6/index";
// falls back to local mongo if the env var isn't set
const CONNECTION_STRING =
  process.env.DATABASE_CONNECTION_STRING ||
  "mongodb://127.0.0.1:27017/kambaz";
await mongoose.connect(CONNECTION_STRING);
const app = express();
// render sits behind a proxy, express needs to trust it for secure cookies
app.set("trust proxy", 1);
app.use(cors({
  credentials: true,
  origin: process.env.CLIENT_URL || "http://localhost:3000",
}));
const sessionOptions = {
  secret: process.env.SESSION_SECRET || "kambaz",
  resave: false,
  saveUninitialized: false,
  // keep sessions in mongo so a server restart (render sleeps when idle)
  // doesn't sign everyone out
  store: MongoStore.create({ mongoUrl: CONNECTION_STRING }),
};
if (process.env.SERVER_ENV !== "development") {
  sessionOptions.proxy = true;
  sessionOptions.cookie = {
    sameSite: "none",
    secure: true,
  };
}
app.use(session(sessionOptions));
app.use(express.json());
// anyone can look at course content, but changing it needs a signed in
// user who is not a student
app.use(["/api/courses", "/api/modules", "/api/assignments"], (req, res, next) => {
  if (req.method === "GET") {
    next();
    return;
  }
  const currentUser = req.session["currentUser"];
  if (!currentUser) {
    res.sendStatus(401);
    return;
  }
  if (currentUser.role === "STUDENT") {
    res.sendStatus(403);
    return;
  }
  next();
});
UserRoutes(app);
CourseRoutes(app);
ModuleRoutes(app);
AssignmentRoutes(app);
EnrollmentRoutes(app);
QuizRoutes(app);
AttemptRoutes(app);
Lab5(app);
Lab6(app);
Hello(app);
app.listen(process.env.PORT || 4000);
