import { Router } from "express";
import {
  addTodo,
  loadTodo,
  updateTodo,
  deleateTodo,
} from "../controller/todoController.js";

const router = Router();

router.get("/", loadTodo);
router.post("/", addTodo);
router.post("/update/:id", updateTodo);
router.post("/delete/:id", deleateTodo);

export const todoRouter = router;
