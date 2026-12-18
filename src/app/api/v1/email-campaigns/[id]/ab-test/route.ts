/**
 * Email A/B Testing API
 */

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { emailCampaigns, emailCampaignVariants, contacts } from "@/lib/db/schema";
import { eq, sql } from "drizzle-orm";
import { requireAuth } from "@/lib/auth/middleware";
import { sendEmail } from "@/lib/email/sender";

// POST /api/v1/email-campaigns/:id/ab-test - Create A/B test
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const auth = await (requireAuth as any)(req);
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const schema = z.object({
    variants: z
      .array(
        z.object({
          subject: z.string().min(1),
          content: z.any(),
        })
      )
      .min(2)
      .max(3),
    testSizePercent: z.number().min(10).max(50),
    winnerCriteria: z.enum(["opens", "clicks"]),
    waitTimeHours: z.number().min(2).max(24),
  });

  try {
    const body = await req.json();
    const data = schema.parse(body);

    // Create variants
    const variantRecords = [];
    for (let i = 0; i < data.variants.length; i++) {
      const [variant] = await db
        .insert(emailCampaignVariants)
        .values({
          emailCampaignId: id,
          variantIndex: i,
          subject: data.variants[i].subject,
          content: data.variants[i].content,
          sentCount: 0,
          openCount: 0,
          clickCount: 0,
        })
        .returning();

      variantRecords.push(variant);
    }

    // Update email campaign
    await db
      .update(emailCampaigns)
      .set({
        // @ts-ignore - V2 fields added via migration
        isAbTest: true,
        variants: variantRecords.map((v) => ({
          id: v.id,
          subject: v.subject,
        })),
        testSizePercent: data.testSizePercent,
        winnerCriteria: data.winnerCriteria,
        waitTimeHours: data.waitTimeHours,
        testStartedAt: new Date(),
      } as any)
      .where(eq(emailCampaigns.id, id));

    return NextResponse.json({
      success: true,
      variantIds: variantRecords.map((v) => v.id),
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: (error as any).issues },
        { status: 400 }
      );
    }
    console.error("A/B test creation error:", error);
    return NextResponse.json(
      { error: "Failed to create A/B test" },
      { status: 500 }
    );
  }
}

// POST /api/v1/email-campaigns/:id/ab-test/select-winner - Select winner
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const auth = await (requireAuth as any)(req);
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [campaign] = await db
      .select()
      .from(emailCampaigns)
      .where(eq(emailCampaigns.id, id))
      .limit(1);

    if (!campaign) {
      return NextResponse.json(
        { error: "Campaign not found" },
        { status: 404 }
      );
    }

    const variants = await db
      .select()
      .from(emailCampaignVariants)
      .where(eq(emailCampaignVariants.emailCampaignId, id));

    // Calculate results
    const results = variants.map((v: any) => ({
      variantId: v.id,
      subject: v.subject,
      sentCount: v.sentCount,
      openCount: v.openCount,
      clickCount: v.clickCount,
      openRate: v.sentCount > 0 ? (v.openCount / v.sentCount) * 100 : 0,
      clickRate: v.sentCount > 0 ? (v.clickCount / v.sentCount) * 100 : 0,
    }));

    // Select winner based on opens (default)
    const winner = results.reduce((best: any, current: any) => {
      return current.openRate > best.openRate ? current : best;
    });

    return NextResponse.json({ results, winner });
  } catch (error) {
    console.error("Select winner error:", error);
    return NextResponse.json(
      { error: "Failed to select winner" },
      { status: 500 }
    );
  }
}
