import mongoose from "mongoose";
import TodosDao from "./dao";
export default function Lab6(app) {
  const dao = TodosDao();
  // the lab 6 page reads this to show if mongo is up
  app.get("/lab6/status", (req, res) => {
    const configured = Boolean(process.env.DATABASE_CONNECTION_STRING);
    res.json({
      mongo: mongoose.connection.readyState === 1,
      database: mongoose.connection.name,
      note: configured
        ? "DATABASE_CONNECTION_STRING is set."
        : "DATABASE_CONNECTION_STRING is not set.",
    });
  });
  app.get("/lab6/todos", async (req, res) => {
    const { completed } = req.query;
    // query string comes in as text, so turn it into a boolean
    const todos = completed === undefined
      ? await dao.findAllTodos()
      : await dao.findTodosByCompleted(completed === "true");
    res.json(todos);
  });
  app.get("/lab6/todos/:todoId", async (req, res) => {
    const todo = await dao.findTodoById(req.params.todoId);
    if (!todo) {
      res.status(404).json({ message: `Todo ${req.params.todoId} not found` });
      return;
    }
    res.json(todo);
  });
  app.post("/lab6/todos", async (req, res) => {
    const todo = await dao.createTodo(req.body);
    res.json(todo);
  });
  app.put("/lab6/todos/:todoId", async (req, res) => {
    const todo = await dao.updateTodo(req.params.todoId, req.body);
    if (!todo) {
      res.status(404).json({ message: `Todo ${req.params.todoId} not found` });
      return;
    }
    res.json(todo);
  });
  app.delete("/lab6/todos/:todoId", async (req, res) => {
    const status = await dao.deleteTodo(req.params.todoId);
    res.json(status);
  });
}
