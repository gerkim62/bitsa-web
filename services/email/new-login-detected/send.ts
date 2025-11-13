import { sendEmail } from "@/services/email/core/send-email";
import NewLoginDetectedEmail from "@/services/email/new-login-detected/email";
import { NewLoginDetectedInput } from "@/services/email/new-login-detected/types";
import { render, toPlainText } from "@react-email/render";
import { app } from "@/shared/constants";

export async function sendNewLoginDetectedEmail(
  input: NewLoginDetectedInput
) {
  const html = await render(NewLoginDetectedEmail(input));
  const text = toPlainText(html);
  await sendEmail({
    to: input.to,
    subject: `New login detected on your ${app.name} account`,
    html,
    text,
  });
}
