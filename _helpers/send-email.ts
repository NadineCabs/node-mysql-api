import { Resend } from "resend";

let resendClient: Resend | null = null;
let didWarnMissingConfig = false;

export default async function sendEmail({
  to,
  subject,
  html,
  from = process.env.EMAIL_FROM,
}: any) {
  const resendApiKey = process.env.RESEND_API_KEY;

  // Do not crash auth flows when email is not configured in deployment.
  if (!resendApiKey || !from) {
    if (!didWarnMissingConfig) {
      console.warn(
        "Email is not configured: set RESEND_API_KEY and EMAIL_FROM to enable outbound emails.",
      );
      didWarnMissingConfig = true;
    }
    return;
  }

  if (!resendClient) {
    resendClient = new Resend(resendApiKey);
  }

  const overrideTo = process.env.TEST_EMAIL_TO || to;

  await resendClient.emails.send({
    from,
    to: overrideTo,
    subject,
    html,
  });
}