import { Server as HttpServer } from "http";
import { Server } from "socket.io";

let io: Server | null = null;

export function initSockets(server: HttpServer) {
  io = new Server(server, { cors: { origin: "*" } });
  io.on("connection", socket => {
    console.log("socket connected", socket.id);
    socket.on("disconnect", () => console.log("socket disconnected", socket.id));
  });
  return io;
}

export function emitTaskUpdated(task: any) {
  if (!io) return;
  io.emit("task:updated", task);
}
