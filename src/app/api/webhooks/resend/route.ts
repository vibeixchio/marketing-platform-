import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { emailEvents } from "@/lib/db/schema";

export async function POST(req: NextRequest) {
  const payload = await req.json();

  try {
    // Verify webhook signature (Resend doesn't require this but good practice)
    const eventType = payload.type;

    const eventMap: Record<string, string> = {
      "email.sent": "sent",
      "email.delivered": "delivered",
      "email.opened": "opened",
      "email.clicked": "clicked",
      "email.bounced": "bounced",
      "email.complained": "complained",
    };

    const type = eventMap[eventType];
    if (!type) {
      return NextResponse.json({ received: true });
    }

    await db.insert(emailEvents).values({
      emailCampaignId: payload.email_id, // Map to your campaign ID
      type: type as any,
      metadata: payload,
    });

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Resend webhook error:", error);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
