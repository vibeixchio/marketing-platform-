import { createWorker } from "../bullmq";
import { sendEmail } from "@/lib/email/resend";
import { db } from "@/lib/db";
import { emailCampaigns, emailEvents, contacts } from "@/lib/db/schema";
import { eq, inArray } from "drizzle-orm";

interface EmailJobData {
  emailCampaignId: string;
  contactIds: string[];
  subject: string;
  html: string;
  fromName?: string;
  fromEmail?: string;
}

export const emailWorker = createWorker<EmailJobData>(
  "email",
  async (job) => {
    const { emailCampaignId, contactIds, subject, html, fromName, fromEmail } = job.data;

    // Get contacts
    const contactList = await db
      .select()
      .from(contacts)
      .where(inArray(contacts.id, contactIds));

    let sentCount = 0;
    let failedCount = 0;

    for (const contact of contactList) {
      if (!contact.subscribed) continue;

      try {
        await sendEmail({
          to: contact.email,
          subject,
          html,
          from: fromName && fromEmail ? `${fromName} <${fromEmail}>` : undefined,
        });

        await db.insert(emailEvents).values({
          emailCampaignId,
          contactId: contact.id,
          type: "sent",
        });

        sentCount++;
      } catch (error) {
        console.error(`Failed to send to ${contact.email}:`, error);
        failedCount++;
      }
    }

    // Update campaign status
    await db
      .update(emailCampaigns)
      .set({
        status: "sent",
        sentAt: new Date(),
        recipientCount: sentCount,
      })
      .where(eq(emailCampaigns.id, emailCampaignId));
  },
  {
    concurrency: 10,
    limiter: {
      max: 50,
      duration: 60000, // 50 emails per minute
    },
  }
);
