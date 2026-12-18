import { createWorker } from "../bullmq";
import { channelRegistry } from "@/lib/channels/adapter";
import { db } from "@/lib/db";
import { postTargets, posts } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

interface PublishJobData {
  postId: string;
  targetId: string;
  channel: string;
  content: string;
  mediaUrls?: string[];
  accountId: string;
  accessToken: string;
}

export const publishWorker = createWorker<PublishJobData>(
  "publish",
  async (job) => {
    const { postId, targetId, channel, content, mediaUrls, accountId, accessToken } = job.data;

    const adapter = channelRegistry.get(channel);
    if (!adapter) {
      throw new Error(`No adapter found for channel: ${channel}`);
    }

    try {
      const result = await adapter.publish({
        content,
        mediaUrls,
        accountId,
        tokens: { accessToken },
      });

      // Update post target status
      await db
        .update(postTargets)
        .set({
          status: result.success ? "published" : "failed",
          externalId: result.externalId,
          error: result.error,
        })
        .where(eq(postTargets.id, targetId));

      // Update post status if all targets are done
      const targets = await db
        .select()
        .from(postTargets)
        .where(eq(postTargets.postId, postId));

      const allPublished = targets.every((t: { status: string }) => t.status === "published");
      const anyFailed = targets.some((t: { status: string }) => t.status === "failed");

      if (allPublished) {
        await db
          .update(posts)
          .set({ status: "published", publishedAt: new Date() })
          .where(eq(posts.id, postId));
      } else if (anyFailed) {
        await db
          .update(posts)
          .set({ status: "failed" })
          .where(eq(posts.id, postId));
      }

      if (!result.success) {
        throw new Error(result.error);
      }
    } catch (error) {
      await db
        .update(postTargets)
        .set({
          status: "failed",
          error: error instanceof Error ? error.message : "Unknown error",
        })
        .where(eq(postTargets.id, targetId));

      throw error;
    }
  },
  {
    concurrency: 5,
    limiter: {
      max: 10,
      duration: 60000, // 10 requests per minute per channel
    },
  }
);
