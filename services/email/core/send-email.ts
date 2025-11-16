import env from "@/env";
// NOTE: Do not use `app.name` here - use the literal 'BITSA Portal' as requested.
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: env.GMAIL_USER,
    pass: env.GOOGLE_APP_PASSWORD,
  },
});

export async function sendEmail({
  to,
  subject,
  html,
  text,
}: {
  to: string;
  subject: string;
  html: string;
  text?: string;
}) {
  const mailOptions = {
    // Use the friendly app name and the configured gmail address in the standard
    // email "From" header format: "Your App Name" <yourgmailaddress@gmail.com>
    // Use the literal display name BITSA Portal in the "From" header.
    from: `"BITSA Portal" <${env.GMAIL_USER}>`,
    to,
    subject,
    html,
    text,
  };

  const res = await transporter.sendMail(mailOptions);

  return res;
}
