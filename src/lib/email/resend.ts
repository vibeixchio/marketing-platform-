import { Resend } from "resend";

export const resend = new Resend(process.env.RESEND_API_KEY!);

export async function sendEmail({
  to,
  subject,
  html,
  text,
  from,
  replyTo,
}: {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  from?: string;
  replyTo?: string;
}) {
  return resend.emails.send({
    from: from || "Shadow <hello@shadow.app>",
    to,
    subject,
    html,
    text,
    replyTo,
    headers: {
      "X-Entity-Ref-ID": crypto.randomUUID(),
    },
  });
}
