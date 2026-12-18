/**
 * Email sender - stub implementation
 * In production, use Resend/SendGrid
 */

export interface SendEmailOptions {
  to: string;
  subject: string;
  content: any;
  contactId?: string;
  campaignId?: string;
  variantId?: string;
}

export async function sendEmail(
  options: SendEmailOptions
): Promise<{ success: boolean; messageId: string }> {
  const { to, subject } = options;

  console.log(`[EMAIL] Sending to: ${to}, Subject: ${subject}`);

  const messageId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  return {
    success: true,
    messageId,
  };
}
