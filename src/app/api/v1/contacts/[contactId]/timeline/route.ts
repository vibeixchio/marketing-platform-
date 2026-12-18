/**
 * Contact Timeline API
 * GET /api/v1/contacts/:contactId/timeline - Get contact activity timeline
 */

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { analyticsEvents } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { requireAuth } from "@/lib/auth/middleware";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ contactId: string }> }
) {
  const { contactId } = await params;
  const auth = await (requireAuth as any)(req);
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const workspaceId = searchParams.get("workspaceId");
  const limit = parseInt(searchParams.get("limit") || "50");

  if (!workspaceId) {
    return NextResponse.json(
      { error: "workspaceId required" },
      { status: 400 }
    );
  }

  try {
    const events = await db
      .select()
      .from(analyticsEvents)
      .where(eq(analyticsEvents.contactId, contactId))
      .orderBy(desc(analyticsEvents.occurredAt))
      .limit(limit);

    // Calculate attribution
    const firstTouch = events[events.length - 1];
    const lastTouch = events[0];

    const attribution = {
      firstTouch: firstTouch
        ? {
            eventType: firstTouch.eventType,
            occurredAt: firstTouch.occurredAt,
            campaignId: firstTouch.campaignId,
          }
        : null,
      lastTouch: lastTouch
        ? {
            eventType: lastTouch.eventType,
            occurredAt: lastTouch.occurredAt,
            campaignId: lastTouch.campaignId,
          }
        : null,
      totalEvents: events.length,
      campaignBreakdown: events.reduce((acc: Record<string, number>, event: any) => {
        if (event.campaignId) {
          acc[event.campaignId] = (acc[event.campaignId] || 0) + 1;
        }
        return acc;
      }, {} as Record<string, number>),
    };

    return NextResponse.json({
      events,
      attribution,
    });
  } catch (error) {
    console.error("Timeline error:", error);
    return NextResponse.json(
      { error: "Failed to get timeline" },
      { status: 500 }
    );
  }
}
