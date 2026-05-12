import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth) {
    // For MVP allow anonymous viewer (in real app require login)
    (req as any).user = null;
    return next();
  }
  const token = auth.replace("Bearer ", "");
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || "dev-secret") as any;
    (req as any).user = { id: payload.sub, role: payload.role || "Viewer", email: payload.email };
    next();
  } catch (err) {
    (req as any).user = null;
    next();
  }
}
