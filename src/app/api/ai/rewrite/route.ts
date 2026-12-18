import { NextRequest, NextResponse } from "next/server";
import { aiProvider } from "@/lib/ai/provider";
import { PROMPTS, getSystemPrompt } from "@/lib/ai/prompts";
import { requireWorkspaceAuth } from "@/lib/auth/middleware";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { content, instruction, brandKit, workspaceId } = body;
    if (!workspaceId || typeof content !== "string" || !content.trim() || typeof instruction !== "string" || !instruction.trim()) {
      return NextResponse.json({ error: "workspaceId, content, and instruction are required" }, { status: 400 });
    }
    const user = await requireWorkspaceAuth(req, workspaceId);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const prompt = PROMPTS.rewrite(content, instruction);
    const systemPrompt = brandKit ? getSystemPrompt(brandKit) : undefined;

    const result = await aiProvider.generate({
      prompt,
      systemPrompt,
      temperature: 0.7,
    });

    return NextResponse.json({ text: result.text });
  } catch (error) {
    console.error("AI rewrite error:", error);
    return NextResponse.json(
      { error: "Failed to rewrite content" },
      { status: 500 }
    );
  }
}
