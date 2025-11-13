import { sendEmail } from "@/services/email/core/send-email";
import PasswordResetEmail from "@/services/email/password-reset/email";
import { PasswordResetInput } from "@/services/email/password-reset/types";
import { render, toPlainText } from "@react-email/render";
import { app } from "@/shared/constants";

export async function sendPasswordResetEmail(
  input: PasswordResetInput
) {
  const html = await render(PasswordResetEmail(input));
  const text = toPlainText(html);
  await sendEmail({
    to: input.to,
    subject: `Reset your password for ${app.name}`,
    html,
    text,
  });
}
