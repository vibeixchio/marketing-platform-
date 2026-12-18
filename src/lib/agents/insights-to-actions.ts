/**
 * Insights to Actions Agent
 *
 * Takes performance insights and generates draft content
 */

import { db } from "@/lib/db";
import { aiProvider } from "@/lib/ai/provider";
import { getSystemPrompt } from "@/lib/ai/prompts";
import { posts, agentRuns, brandKits } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export interface Insight {
  type: "platform_performance" | "content_theme" | "timing" | "format";
  description: string;
  confidence: number;
  data: Record<string, any>;
}

export interface AgentRunInput {
  workspaceId: string;
  userId: string;
  insight: Insight;
  campaignId?: string;
  count?: number;
}

export async function runInsightsToActions(input: AgentRunInput) {
  const { workspaceId, userId, insight, campaignId, count = 3 } = input;

  // Create agent run record
  const [agentRun] = await db
    .insert(agentRuns)
    .values({
      workspaceId,
      userId,
      agentType: "insights_to_actions",
      inputContext: insight,
      status: "running",
    })
    .returning();

  try {
    // Get brand kit
    const [brandKit] = await db
      .select()
      .from(brandKits)
      .where(eq(brandKits.workspaceId, workspaceId))
      .limit(1);

    // Build prompt based on insight type
    let prompt = "";

    switch (insight.type) {
      case "platform_performance":
        prompt = `Based on the insight that "${insight.description}", generate ${count} social media posts for ${insight.data.platform}. Each post should be engaging and on-brand.`;
        break;
      case "content_theme":
        prompt = `Based on the insight that "${insight.description}", generate ${count} content pieces around this theme. Make them valuable and shareable.`;
        break;
      case "timing":
        prompt = `Based on the insight that "${insight.description}", generate ${count} posts optimized for this timing. Consider the audience's behavior.`;
        break;
      case "format":
        prompt = `Based on the insight that "${insight.description}", generate ${count} pieces in this format. Adapt the content to fit the format perfectly.`;
        break;
    }

    // Generate content
    const result = await aiProvider.generate({
      prompt,
      systemPrompt: getSystemPrompt(brandKit),
      maxTokens: 2000,
      temperature: 0.7,
    });

    // Parse and create draft posts
    const generatedPosts: Array<{ content: string; channel: string }> = [];

    // Simple parsing - in production, use structured output
    const postBlocks = result.text.split("\n\n").filter((block) => block.trim());

    for (let i = 0; i < Math.min(count, postBlocks.length); i++) {
      const post = await db
        .insert(posts)
        .values({
          workspaceId,
          campaignId: campaignId || null,
          content: postBlocks[i],
          status: "draft",
        })
        .returning();

      generatedPosts.push({
        content: postBlocks[i],
        channel: insight.data.platform || "generic",
      });
    }

    // Update agent run
    await db
      .update(agentRuns)
      .set({
        status: "completed",
        outputActions: { posts: generatedPosts },
        completedAt: new Date(),
      })
      .where(eq(agentRuns.id, agentRun.id));

    return {
      success: true,
      agentRunId: agentRun.id,
      postsCreated: generatedPosts.length,
    };
  } catch (error) {
    console.error("Insights to actions agent error:", error);

    await db
      .update(agentRuns)
      .set({
        status: "failed",
        errorMessage: error instanceof Error ? error.message : "Unknown error",
        completedAt: new Date(),
      })
      .where(eq(agentRuns.id, agentRun.id));

    throw error;
  }
}
