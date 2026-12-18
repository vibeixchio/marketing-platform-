/**
 * Email A/B Testing Implementation
 * 
 * Features:
 * - Create A/B tests with 2-3 subject line variants
 * - Send to test_size_percent of audience (split evenly)
 * - Auto-select winner after wait_time based on opens or clicks
 * - Send winner to remaining audience
 */

import { eq, sql, and } from "drizzle-orm";
import { db } from "@/lib/db";
import { emailCampaigns, emailCampaignVariants, contacts } from "@/lib/db/schema";
import { sendEmail } from "@/lib/email/sender";

export interface ABTestConfig {
  emailCampaignId: string;
  variants: Array<{
    subject: string;
    content: any;
  }>;
  testSizePercent: number; // 10-50%
  winnerCriteria: "opens" | "clicks";
  waitTimeHours: number; // 2-24 hours
}

export interface ABTestResult {
  variantId: string;
  subject: string;
  sentCount: number;
  openCount: number;
  clickCount: number;
  openRate: number;
  clickRate: number;
}

/**
 * Create an A/B test for an email campaign
 */
export async function createABTest(config: ABTestConfig) {
  const { emailCampaignId, variants, testSizePercent, winnerCriteria, waitTimeHours } = config;

  if (variants.length < 2 || variants.length > 3) {
    throw new Error("A/B test must have 2-3 variants");
  }

  if (testSizePercent < 10 || testSizePercent > 50) {
    throw new Error("Test size must be between 10-50%");
  }

  if (waitTimeHours < 2 || waitTimeHours > 24) {
    throw new Error("Wait time must be between 2-24 hours");
  }

  // Create variants
  const variantRecords = [];
  for (let i = 0; i < variants.length; i++) {
    const [variant] = await db
      .insert(emailCampaignVariants)
      .values({
        emailCampaignId,
        variantIndex: i,
        subject: variants[i].subject,
        content: variants[i].content,
        sentCount: 0,
        openCount: 0,
        clickCount: 0,
      })
      .returning();

    variantRecords.push(variant);
  }

  // Update email campaign with A/B test config
  await db
    .update(emailCampaigns)
    .set({
      isAbTest: true,
      variants: variantRecords.map((v) => ({
        id: v.id,
        subject: v.subject,
      })),
      testSizePercent,
      winnerCriteria,
      waitTimeHours,
      testStartedAt: new Date(),
    })
    .where(eq(emailCampaigns.id, emailCampaignId));

  return {
    success: true,
    variantIds: variantRecords.map((v) => v.id),
    message: `A/B test created with ${variants.length} variants`,
  };
}

/**
 * Send A/B test to test_size_percent of audience
 */
export async function sendABTest(emailCampaignId: string, contactIds: string[]) {
  const [campaign] = await db
    .select()
    .from(emailCampaigns)
    .where(eq(emailCampaigns.id, emailCampaignId))
    .limit(1);

  if (!campaign || !campaign.isAbTest) {
    throw new Error("Campaign is not an A/B test");
  }

  const variants = await db
    .select()
    .from(emailCampaignVariants)
    .where(eq(emailCampaignVariants.emailCampaignId, emailCampaignId));

  if (variants.length === 0) {
    throw new Error("No variants found for A/B test");
  }

  // Calculate test size
  const testSize = Math.floor((contactIds.length * campaign.testSizePercent!) / 100);
  const perVariant = Math.floor(testSize / variants.length);

  // Shuffle contacts
  const shuffled = [...contactIds].sort(() => Math.random() - 0.5);
  const testContacts = shuffled.slice(0, testSize);

  // Split evenly across variants
  const variantAssignments: Record<string, string[]> = {};
  variants.forEach((v: any) => {
    variantAssignments[v.id] = [];
  });

  testContacts.forEach((contactId, index) => {
    const variantIndex = index % variants.length;
    const variantId = variants[variantIndex].id;
    variantAssignments[variantId].push(contactId);
  });

  // Send emails for each variant
  for (const variant of variants) {
    const variantContacts = variantAssignments[variant.id];

    for (const contactId of variantContacts) {
      const [contact] = await db
        .select()
        .from(contacts)
        .where(eq(contacts.id, contactId))
        .limit(1);

      if (!contact || !contact.subscribed) continue;

      try {
        await sendEmail({
          to: contact.email,
          subject: variant.subject,
          content: variant.content,
          contactId: contact.id,
          campaignId: emailCampaignId,
          variantId: variant.id,
        });

        // Update sent count
        await db
          .update(emailCampaignVariants)
          .set({
            sentCount: sql`${emailCampaignVariants.sentCount} + 1`,
          })
          .where(eq(emailCampaignVariants.id, variant.id));
      } catch (error) {
        console.error(`Failed to send A/B test email to ${contact.email}:`, error);
      }
    }
  }

  // Schedule winner selection job
  const winnerSelectTime = new Date();
  winnerSelectTime.setHours(winnerSelectTime.getHours() + campaign.waitTimeHours!);

  // In production, this would be a BullMQ job
  console.log(`A/B test sent. Winner will be selected at ${winnerSelectTime.toISOString()}`);

  return {
    success: true,
    testSize,
    perVariant,
    winnerSelectTime,
  };
}

/**
 * Analyze A/B test results and select winner
 */
export async function selectWinner(emailCampaignId: string): Promise<ABTestResult[]> {
  const [campaign] = await db
    .select()
    .from(emailCampaigns)
    .where(eq(emailCampaigns.id, emailCampaignId))
    .limit(1);

  if (!campaign || !campaign.isAbTest) {
    throw new Error("Campaign is not an A/B test");
  }

  const variants = await db
    .select()
    .from(emailCampaignVariants)
    .where(eq(emailCampaignVariants.emailCampaignId, emailCampaignId));

  // Calculate results
  const results: ABTestResult[] = variants.map((v: any) => ({
    variantId: v.id,
    subject: v.subject,
    sentCount: v.sentCount,
    openCount: v.openCount,
    clickCount: v.clickCount,
    openRate: v.sentCount > 0 ? (v.openCount / v.sentCount) * 100 : 0,
    clickRate: v.sentCount > 0 ? (v.clickCount / v.sentCount) * 100 : 0,
  }));

  // Select winner based on criteria
  const winner = results.reduce((best, current) => {
    const bestMetric = campaign.winnerCriteria === "opens" ? best.openRate : best.clickRate;
    const currentMetric = campaign.winnerCriteria === "opens" ? current.openRate : current.clickRate;
    return currentMetric > bestMetric ? current : best;
  });

  // Update campaign with winner
  await db
    .update(emailCampaigns)
    .set({
      winnerVariantId: winner.variantId,
      winnerSelectedAt: new Date(),
    })
    .where(eq(emailCampaigns.id, emailCampaignId));

  console.log(`A/B test winner selected: ${winner.subject} (${campaign.winnerCriteria === "opens" ? winner.openRate : winner.clickRate}%)`);

  return results;
}

/**
 * Send winner to remaining audience
 */
export async function sendWinner(emailCampaignId: string, allContactIds: string[]) {
  const [campaign] = await db
    .select()
    .from(emailCampaigns)
    .where(eq(emailCampaigns.id, emailCampaignId))
    .limit(1);

  if (!campaign || !campaign.winnerVariantId) {
    throw new Error("No winner selected for A/B test");
  }

  const [winner] = await db
    .select()
    .from(emailCampaignVariants)
    .where(eq(emailCampaignVariants.id, campaign.winnerVariantId))
    .limit(1);

  if (!winner) {
    throw new Error("Winner variant not found");
  }

  // Calculate which contacts didn't receive test
  const testSize = Math.floor((allContactIds.length * campaign.testSizePercent!) / 100);
  const remainingContacts = allContactIds.slice(testSize);

  console.log(`Sending winner to ${remainingContacts.length} remaining contacts`);

  // Send winner to remaining contacts
  for (const contactId of remainingContacts) {
    const [contact] = await db
      .select()
      .from(contacts)
      .where(eq(contacts.id, contactId))
      .limit(1);

    if (!contact || !contact.subscribed) continue;

    try {
      await sendEmail({
        to: contact.email,
        subject: winner.subject,
        content: winner.content,
        contactId: contact.id,
        campaignId: emailCampaignId,
        variantId: winner.id,
      });
    } catch (error) {
      console.error(`Failed to send winner email to ${contact.email}:`, error);
    }
  }

  return {
    success: true,
    winnerSubject: winner.subject,
    remainingCount: remainingContacts.length,
  };
}

