import { Queue, Worker, Job } from "bullmq";
import Redis from "ioredis";

const connection = new Redis(process.env.REDIS_URL!);

// Queues
export const publishQueue = new Queue("publish", { connection });
export const emailQueue = new Queue("email", { connection });
export const analyticsQueue = new Queue("analytics", { connection });
export const aiBatchQueue = new Queue("ai-batch", { connection });

// Worker factory
export function createWorker<T = any>(
  queueName: string,
  processor: (job: Job<T>) => Promise<void>,
  options?: {
    concurrency?: number;
    limiter?: {
      max: number;
      duration: number;
    };
  }
) {
  return new Worker(queueName, processor, {
    connection,
    concurrency: options?.concurrency || 1,
    limiter: options?.limiter,
  });
}

// Job helpers
export async function scheduleJob<T = any>(
  queue: Queue,
  data: T,
  scheduledFor: Date,
  jobId?: string
) {
  const delay = scheduledFor.getTime() - Date.now();
  return queue.add(jobId || "job", data, {
    delay: Math.max(0, delay),
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 5000,
    },
  });
}

export async function addJob<T = any>(queue: Queue, data: T, jobId?: string) {
  return queue.add(jobId || "job", data, {
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 5000,
    },
  });
}
