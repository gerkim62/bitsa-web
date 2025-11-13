import { sendEmail } from "@/services/email/core/send-email";
import SecurityAccountChangesEmail from "@/services/email/security-account-changes/email";
import { SecurityAccountChangesInput } from "@/services/email/security-account-changes/types";
import { render, toPlainText } from "@react-email/render";
import { app } from "@/shared/constants";

export async function sendSecurityAccountChangesEmail(
  input: SecurityAccountChangesInput
) {
  const html = await render(SecurityAccountChangesEmail(input));
  const text = toPlainText(html);
  await sendEmail({
    to: input.to,
    subject: `Security update for your ${app.name} account`,
    html,
    text,
  });
}
