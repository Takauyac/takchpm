import { Request, Response } from "express";
import { createTaskService, listTasksService, updateTaskService } from "../services/taskService";
import { insertAudit } from "../services/auditService";

export async function createTask(req: Request, res: Response) {
  try {
    const payload = req.body;
    const task = await createTaskService(payload);
    await insertAudit({
      actorId: (req as any).user?.id || null,
      action: "create",
      entityType: "task",
      entityId: task.id,
      diff: payload
    });
    // emit socket event via simple pub (sockets module listens to DB changes in real app)
    res.status(201).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create task" });
  }
}

export async function listTasks(req: Request, res: Response) {
  try {
    const tasks = await listTasksService();
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to list tasks" });
  }
}

export async function updateTask(req: Request, res: Response) {
  try {
    const id = req.params.id;
    const payload = req.body;
    const task = await updateTaskService(id, payload);
    await insertAudit({
      actorId: (req as any).user?.id || null,
      action: "update",
      entityType: "task",
      entityId: id,
      diff: payload
    });
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update task" });
  }
}
