import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-02-24.acacia",
});

export const PLANS = {
  free: {
    name: "Free",
    priceId: null,
    aiCredits: 100,
    maxContacts: 500,
    maxScheduledPosts: 20,
    maxSeats: 1,
  },
  pro: {
    name: "Pro",
    priceId: process.env.STRIPE_PRO_PRICE_ID,
    aiCredits: 1000,
    maxContacts: 5000,
    maxScheduledPosts: 200,
    maxSeats: 3,
  },
  team: {
    name: "Team",
    priceId: process.env.STRIPE_TEAM_PRICE_ID,
    aiCredits: 5000,
    maxContacts: 20000,
    maxScheduledPosts: 1000,
    maxSeats: 10,
  },
};

export async function createCustomer(email: string, name?: string) {
  return stripe.customers.create({
    email,
    name,
  });
}

export async function createSubscription(customerId: string, priceId: string) {
  return stripe.subscriptions.create({
    customer: customerId,
    items: [{ price: priceId }],
    payment_behavior: "default_incomplete",
    expand: ["latest_invoice.payment_intent"],
  });
}

export async function cancelSubscription(subscriptionId: string) {
  return stripe.subscriptions.cancel(subscriptionId);
}

export async function getSubscription(subscriptionId: string) {
  return stripe.subscriptions.retrieve(subscriptionId);
}
