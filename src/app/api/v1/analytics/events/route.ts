/**
 * Analytics Events API
 * POST /api/v1/analytics/events - Ingest analytics events
 * GET /api/v1/analytics/events - Query events
 */

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { analyticsEvents } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { requireWorkspaceAuth } from "@/lib/auth/middleware";

const eventSchema = z.object({
  workspaceId: z.string().uuid(),
  contactId: z.string().uuid().optional(),
  sessionId: z.string().optional(),
  eventType: z.enum([
    "page_view",
    "form_submit",
    "email_open",
    "email_click",
    "post_engagement",
    "link_click",
    "custom",
  ]),
  eventData: z.record(z.string(), z.any()),
  campaignId: z.string().uuid().optional(),
  postId: z.string().uuid().optional(),
  linkId: z.string().uuid().optional(),
  ip: z.string().optional(),
  userAgent: z.string().optional(),
  country: z.string().optional(),
  city: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = eventSchema.parse(body);
    const auth = await requireWorkspaceAuth(req, data.workspaceId);
    if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const [event] = await db
      .insert(analyticsEvents)
      .values({
        workspaceId: data.workspaceId,
        contactId: data.contactId || null,
        sessionId: data.sessionId || null,
        eventType: data.eventType,
        eventData: data.eventData,
        campaignId: data.campaignId || null,
        postId: data.postId || null,
        linkId: data.linkId || null,
        ip: data.ip || null,
        userAgent: data.userAgent || null,
        country: data.country || null,
        city: data.city || null,
      })
      .returning();

    return NextResponse.json({ success: true, eventId: event.id });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: (error as any).issues },
        { status: 400 }
      );
    }
    console.error("Analytics event error:", error);
    return NextResponse.json(
      { error: "Failed to ingest event" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const workspaceId = searchParams.get("workspaceId");
  const limit = parseInt(searchParams.get("limit") || "100");

  if (!workspaceId) {
    return NextResponse.json(
      { error: "workspaceId required" },
      { status: 400 }
    );
  }

  try {
    const auth = await requireWorkspaceAuth(req, workspaceId);
    if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const events = await db
      .select()
      .from(analyticsEvents)
      .where(eq(analyticsEvents.workspaceId, workspaceId))
      .orderBy(desc(analyticsEvents.occurredAt))
      .limit(limit);

    return NextResponse.json({ events });
  } catch (error) {
    console.error("Query events error:", error);
    return NextResponse.json(
      { error: "Failed to query events" },
      { status: 500 }
    );
  }
}
