import { db } from "../db";

export async function createTaskService(payload: any) {
  const [task] = await db("tasks").insert({
    project_id: payload.projectId || null,
    title: payload.title,
    description: payload.description || null,
    assignee_id: payload.assigneeId || null,
    status: payload.status || "Backlog",
    priority: payload.priority || "Medium",
    target_date: payload.targetDate || null,
    due_date: payload.dueDate || null,
    tags: payload.tags || null,
    related_tasks: payload.relatedTasks || null
  }).returning("*");
  return task;
}

export async function listTasksService() {
  return db("tasks").select("*").orderBy("created_at", "desc");
}

export async function updateTaskService(id: string, payload: any) {
  const [task] = await db("tasks").where({ id }).update({
    title: payload.title,
    description: payload.description,
    assignee_id: payload.assigneeId || null,
    status: payload.status,
    priority: payload.priority,
    target_date: payload.targetDate || null,
    due_date: payload.dueDate || null,
    tags: payload.tags || null,
    related_tasks: payload.relatedTasks || null,
    updated_at: db.fn.now()
  }).returning("*");
  return task;
}
