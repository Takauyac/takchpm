import { Router } from "express";
import { createTask, listTasks, updateTask } from "../controllers/taskController";

const router = Router();

router.post("/", createTask);
router.get("/", listTasks);
router.put("/:id", updateTask);

export default router;
