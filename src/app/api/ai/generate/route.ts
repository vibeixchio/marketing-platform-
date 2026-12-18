import { NextRequest, NextResponse } from "next/server";
import { aiProvider } from "@/lib/ai/provider";
import { getSystemPrompt, PROMPTS } from "@/lib/ai/prompts";
import { db } from "@/lib/db";
import { aiGenerations, brandKits, memberships } from "@/lib/db/schema";
import { and, eq } from "drizzle-orm";
import { auth } from "@/lib/auth/config";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { type, prompt, brandKitId, options, workspaceId } = body;
    if (!workspaceId || typeof prompt !== "string" || !prompt.trim()) {
      return NextResponse.json({ error: "workspaceId and prompt are required" }, { status: 400 });
    }

    const session = await auth.api.getSession({ headers: req.headers });
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const [membership] = await db
      .select({ id: memberships.id })
      .from(memberships)
      .where(and(eq(memberships.userId, session.user.id), eq(memberships.workspaceId, workspaceId)))
      .limit(1);
    if (!membership) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    let brandKit: typeof brandKits.$inferSelect | undefined;
    if (brandKitId) {
      [brandKit] = await db
        .select()
        .from(brandKits)
        .where(and(eq(brandKits.id, brandKitId), eq(brandKits.workspaceId, workspaceId)))
        .limit(1);
      if (!brandKit) return NextResponse.json({ error: "Brand kit not found" }, { status: 404 });
    }

    const systemPrompt = getSystemPrompt(brandKit);

    // Build prompt based on type
    let fullPrompt = prompt;
    if (type === "social" && options?.platform) {
      fullPrompt = PROMPTS.socialPost(options.platform, prompt, brandKit);
    } else if (type === "ad" && options?.platform) {
      fullPrompt = PROMPTS.adCopy(options.platform, prompt, brandKit);
    } else if (type === "email") {
      fullPrompt = PROMPTS.emailCampaign(prompt, options?.audience || "", brandKit);
    } else if (type === "blog") {
      fullPrompt = PROMPTS.blogOutline(prompt, brandKit);
    }

    // Generate content
    const result = await aiProvider.generate({
      prompt: fullPrompt,
      systemPrompt,
      model: options?.model,
      maxTokens: options?.maxTokens,
      temperature: options?.temperature ?? 0.7,
      stream: options?.stream,
    });

    // Save generation record
    await db.insert(aiGenerations).values({
      workspaceId,
      prompt: fullPrompt,
      response: result.text,
      model: result.model,
      tokensUsed: result.tokensUsed,
      cost: result.cost.toString(),
      type: "generate",
    });

    return NextResponse.json({
      text: result.text,
      tokensUsed: result.tokensUsed,
      cost: result.cost,
    });
  } catch (error) {
    console.error("AI generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate content" },
      { status: 500 }
    );
  }
}
