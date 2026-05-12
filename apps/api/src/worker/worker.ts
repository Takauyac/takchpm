import { Worker, Queue } from "bullmq";
import IORedis from "ioredis";
import dotenv from "dotenv";

dotenv.config();

const connection = new IORedis(process.env.REDIS_URL);

export const reminderQueue = new Queue("reminders", { connection });

export function startWorker() {
  const worker = new Worker("reminders", async job => {
    console.log("Processing job", job.name, job.data);
    // Placeholder: send reminder email using mailer util
    // In production: fetch task, compose email, send via SMTP provider
  }, { connection });

  worker.on("completed", job => console.log("Job completed", job.id));
  worker.on("failed", (job, err) => console.error("Job failed", job?.id, err));
}
