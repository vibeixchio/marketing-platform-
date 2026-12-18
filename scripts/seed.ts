#!/usr/bin/env node

import { db } from "../src/lib/db";
import * as schema from "../src/lib/db/schema";
import { v4 as uuidv4 } from "uuid";

async function seed() {
  console.log("🌱 Seeding database...");

  // Create demo user
  const userId = uuidv4();
  await db.insert(schema.users).values({
    id: userId,
    email: "demo@shadow.app",
    name: "Demo User",
    emailVerified: true,
  });

  // Create demo workspace
  const workspaceId = uuidv4();
  await db.insert(schema.workspaces).values({
    id: workspaceId,
    name: "Acme Inc",
    slug: "acme-inc",
    websiteUrl: "https://acme.com",
    industry: "saas",
    goals: "increase brand awareness",
    plan: "pro",
    aiCredits: 1000,
    maxContacts: 5000,
    maxScheduledPosts: 200,
    maxSeats: 3,
  });

  // Create membership
  await db.insert(schema.memberships).values({
    userId,
    workspaceId,
    role: "owner",
  });

  // Create brand kit
  const brandKitId = uuidv4();
  await db.insert(schema.brandKits).values({
    id: brandKitId,
    workspaceId,
    primaryColor: "#6366f1",
    secondaryColor: "#8b5cf6",
    fonts: ["Inter", "Geist"],
    toneOfVoice: "Professional yet approachable. Clear, concise, and confident. We speak like a trusted advisor who gets things done.",
    targetAudience: "Startup founders, solo entrepreneurs, and small marketing teams looking to scale their presence without hiring a full team.",
    bannedWords: ["synergy", "leverage", "disrupt", "game-changer"],
    examplePosts: [
      "Just shipped our biggest update yet. Here's what changed and why it matters for your workflow.",
      "3 mistakes we made scaling from 0 to 10K users. Learn from our failures.",
    ],
  });

  // Create campaigns
  const campaigns = [
    {
      id: uuidv4(),
      workspaceId,
      name: "Q4 Product Launch",
      goal: "Generate 500 signups for our new feature",
      startDate: new Date("2024-10-01"),
      endDate: new Date("2024-12-31"),
      channels: ["twitter", "linkedin", "email"],
      budget: "5000.00",
      status: "active",
    },
    {
      id: uuidv4(),
      workspaceId,
      name: "Holiday Sale 2024",
      goal: "Drive holiday season revenue",
      startDate: new Date("2024-11-15"),
      endDate: new Date("2024-12-25"),
      channels: ["instagram", "facebook", "email"],
      budget: "10000.00",
      status: "active",
    },
    {
      id: uuidv4(),
      workspaceId,
      name: "Brand Awareness",
      goal: "Increase brand recognition in target market",
      startDate: new Date("2024-09-01"),
      endDate: new Date("2025-03-01"),
      channels: ["twitter", "linkedin", "instagram"],
      budget: "15000.00",
      status: "active",
    },
  ];

  for (const campaign of campaigns) {
    await db.insert(schema.campaigns).values(campaign);
  }

  // Create posts
  const postContents = [
    "Excited to announce our Q4 roadmap! 🚀 New features coming your way that will transform how you work.",
    "Behind the scenes: How we built our analytics dashboard in 2 weeks. Thread 🧵",
    "Customer spotlight: How @startupXYZ increased conversions by 340% using our platform.",
    "Hot take: Most marketing tools are overengineered. Here's what actually matters.",
    "We just hit 10K users! Thank you to everyone who believed in us from day one. 🙏",
    "New blog post: 5 lessons from scaling a SaaS to $1M ARR. Link in bio.",
    "Pro tip: Your best marketing channel is the one you're already good at. Double down there first.",
    "Just wrapped our customer advisory board meeting. The feedback was 🔥 Big updates coming soon.",
    "Weekend reading: Our founder's essay on building in public. What would you add?",
    "Shoutout to our support team for maintaining a 2-hour response time. You're the real MVPs.",
  ];

  for (let i = 0; i < 30; i++) {
    const campaignId = campaigns[i % 3].id;
    await db.insert(schema.posts).values({
      id: uuidv4(),
      workspaceId,
      campaignId,
      content: postContents[i % postContents.length],
      status: i < 10 ? "published" : i < 20 ? "scheduled" : "draft",
      scheduledFor: i >= 10 && i < 20 ? new Date(Date.now() + (i - 10) * 86400000) : null,
      publishedAt: i < 10 ? new Date(Date.now() - (10 - i) * 86400000) : null,
    });
  }

  // Create contacts
  const firstNames = ["Emma", "Liam", "Olivia", "Noah", "Ava", "Ethan", "Sophia", "Mason", "Isabella", "Logan"];
  const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez"];

  for (let i = 0; i < 200; i++) {
    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[Math.floor(i / 10) % lastNames.length];
    await db.insert(schema.contacts).values({
      id: uuidv4(),
      workspaceId,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`,
      firstName,
      lastName,
      source: i % 3 === 0 ? "form" : i % 3 === 1 ? "import" : "manual",
      subscribed: Math.random() > 0.1,
    });
  }

  // Create contact tags
  const tags = [
    { id: uuidv4(), workspaceId, name: "Lead", color: "#3b82f6" },
    { id: uuidv4(), workspaceId, name: "Customer", color: "#10b981" },
    { id: uuidv4(), workspaceId, name: "VIP", color: "#f59e0b" },
    { id: uuidv4(), workspaceId, name: "Churned", color: "#ef4444" },
  ];

  for (const tag of tags) {
    await db.insert(schema.contactTags).values(tag);
  }

  // Create segments
  await db.insert(schema.segments).values({
    id: uuidv4(),
    workspaceId,
    name: "Active Customers",
    rules: [{ field: "tag", operator: "equals", value: "Customer" }],
    contactCount: 45,
  });

  await db.insert(schema.segments).values({
    id: uuidv4(),
    workspaceId,
    name: "Newsletter Subscribers",
    rules: [{ field: "subscribed", operator: "equals", value: true }],
    contactCount: 180,
  });

  // Create email campaigns
  await db.insert(schema.emailCampaigns).values({
    id: uuidv4(),
    workspaceId,
    subject: "Welcome to Acme Inc!",
    content: { blocks: [] },
    status: "sent",
    sentAt: new Date(),
    recipientCount: 150,
    openRate: "42.50",
    clickRate: "12.30",
  });

  // Create links
  await db.insert(schema.links).values({
    id: uuidv4(),
    workspaceId,
    originalUrl: "https://acme.com/product-launch",
    shortCode: "launch24",
    shortUrl: "https://shdw.co/launch24",
    utmSource: "twitter",
    utmMedium: "social",
    utmCampaign: "q4-launch",
    clickCount: 234,
  });

  // Create assets
  await db.insert(schema.assets).values({
    id: uuidv4(),
    workspaceId,
    name: "hero-image.png",
    url: "https://assets.shadow.app/hero.png",
    type: "image",
    size: 245000,
    mimeType: "image/png",
    width: 1200,
    height: 630,
  });

  // Create AI generations
  await db.insert(schema.aiGenerations).values({
    id: uuidv4(),
    workspaceId,
    prompt: "Write a LinkedIn post about our new feature",
    response: "Excited to share our latest update...",
    model: "gpt-4o-mini",
    tokensUsed: 150,
    cost: "0.000023",
    type: "generate",
  });

  console.log("✅ Seed complete!");
  console.log(`   User: demo@shadow.app`);
  console.log(`   Workspace: Acme Inc`);
  console.log(`   Campaigns: ${campaigns.length}`);
  console.log(`   Posts: 30`);
  console.log(`   Contacts: 200`);
}

seed().catch(console.error);
