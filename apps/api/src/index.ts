import http from "http";
import { app } from "./app";
import { initSockets } from "./sockets";
import { startWorker } from "./worker/worker";
import dotenv from "dotenv";

dotenv.config();

const server = http.createServer(app);
initSockets(server);

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`API server listening on ${PORT}`);
});

// start background worker
startWorker();
