import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function sendEmail({
  to,
  subject,
  html,
  from = process.env.EMAIL_FROM,
}: any) {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is not set");
  }
  if (!from) {
    throw new Error("EMAIL_FROM is not set");
  }

  const overrideTo = process.env.TEST_EMAIL_TO || to;

  await resend.emails.send({
    from,
    to: overrideTo,
    subject,
    html,
  });
}