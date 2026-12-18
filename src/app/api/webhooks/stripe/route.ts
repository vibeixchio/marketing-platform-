import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/payments/stripe";
import { db } from "@/lib/db";
import { subscriptions, workspaces } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  const payload = await req.text();
  const signature = req.headers.get("stripe-signature")!;

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      payload,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const subscription = event.data.object as any;
        await db
          .insert(subscriptions)
          .values({
            workspaceId: subscription.metadata.workspaceId,
            stripeCustomerId: subscription.customer,
            stripeSubscriptionId: subscription.id,
            stripePriceId: subscription.items.data[0]?.price.id,
            status: subscription.status,
            currentPeriodEnd: new Date(subscription.current_period_end * 1000),
          })
          .onConflictDoUpdate({
            target: subscriptions.workspaceId,
            set: {
              status: subscription.status,
              stripePriceId: subscription.items.data[0]?.price.id,
              currentPeriodEnd: new Date(subscription.current_period_end * 1000),
            },
          });

        // Update workspace plan
        const plan = subscription.items.data[0]?.price.metadata?.plan || "pro";
        await db
          .update(workspaces)
          .set({ plan })
          .where(eq(workspaces.id, subscription.metadata.workspaceId));

        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as any;
        await db
          .update(subscriptions)
          .set({ status: "canceled" })
          .where(eq(subscriptions.stripeSubscriptionId, subscription.id));

        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
