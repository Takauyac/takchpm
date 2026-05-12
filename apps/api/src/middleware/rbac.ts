import { Request, Response, NextFunction } from "express";

export function rbacMiddleware(req: Request, res: Response, next: NextFunction) {
  const user = (req as any).user;
  if (!user) {
    // allow read-only access for unauthenticated in MVP
    (req as any).can = (action: string) => action === "read";
    return next();
  }
  (req as any).can = (action: string) => {
    const role = user.role || "Viewer";
    if (role === "Admin") return true;
    if (role === "PM") return action !== "admin:*";
    if (role === "Contributor") return ["read", "create", "update"].includes(action);
    return action === "read";
  };
  next();
}
