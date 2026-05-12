import express from "express";
import tasksRouter from "./routes/tasks";
import { authMiddleware } from "./middleware/auth";
import { rbacMiddleware } from "./middleware/rbac";
import cors from "cors";

export const app = express();
app.use(cors());
app.use(express.json());

// public health
app.get("/health", (req, res) => res.json({ ok: true }));

// auth middleware attaches user to req.user
app.use(authMiddleware);

// API routes
app.use("/api/tasks", rbacMiddleware, tasksRouter);
