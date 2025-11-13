import { sendEmail } from "@/services/email/core/send-email";
import EmailVerificationEmail from "@/services/email/email-verification/email";
import { EmailVerificationInput } from "@/services/email/email-verification/types";
import { render, toPlainText } from "@react-email/render";
import { app } from "@/shared/constants";

export async function sendEmailVerificationEmail(
  input: EmailVerificationInput
) {
  const html = await render(EmailVerificationEmail(input));
  const text = toPlainText(html);
  await sendEmail({
    to: input.to,
    subject: `Verify your email for ${app.name}`,
    html,
    text,
  });
}
