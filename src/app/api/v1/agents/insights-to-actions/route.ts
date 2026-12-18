/**
 * Insights to Actions Agent API
 * POST /api/v1/agents/insights-to-actions - Trigger agent
 */

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { runInsightsToActions } from "@/lib/agents/insights-to-actions";
import { requireWorkspaceAuth } from "@/lib/auth/middleware";

const requestSchema = z.object({
  workspaceId: z.string().uuid(),
  insight: z.object({
    type: z.enum(["platform_performance", "content_theme", "timing", "format"]),
    description: z.string().min(10),
    confidence: z.number().min(0).max(1),
    data: z.record(z.string(), z.any()),
  }),
  campaignId: z.string().uuid().optional(),
  count: z.number().min(1).max(10).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = requestSchema.parse(body);
    const auth = await requireWorkspaceAuth(req, data.workspaceId);
    if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const result = await runInsightsToActions({
      workspaceId: data.workspaceId,
      userId: auth.id,
      insight: data.insight,
      campaignId: data.campaignId,
      count: data.count,
    });

    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: (error as any).issues },
        { status: 400 }
      );
    }
    console.error("Agent error:", error);
    return NextResponse.json(
      { error: "Failed to run agent" },
      { status: 500 }
    );
  }
}
