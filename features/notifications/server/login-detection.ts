import { prisma } from "@/lib/prisma";
import { type LoginNotificationData } from "../schemas/login-notification";
import { sendNewLoginDetectedEmail } from "@/services/email/new-login-detected/send";
import { formatDateTime } from "@/lib/formaters";

export async function detectNewLogin() {
  // For simplicity, we'll send a notification for every login
  // This is more secure as it alerts users to all login activity
  return {
    isNewDevice: true, // Always treat as new login for notification
    recentSessions: 0,
  };
}

export async function createLoginNotification(data: LoginNotificationData) {
  const detection = await detectNewLogin();

  if (!detection.isNewDevice) {
    return null; // No notification needed
  }

  // Get user email
  const user = await prisma.user.findUnique({
    where: { id: data.userId },
    select: { email: true },
  });

  if (!user) {
    return null;
  }

  // Create in-app notification
  const notification = await prisma.notification.create({
    data: {
      title: "New Login Detected",
      message: `We detected a new login to your account from ${data.device} using ${data.browser} on ${data.os}. If this wasn't you, please secure your account immediately.`,
      recipientId: data.userId,
      link: {
        create: {
          isOutsideApp: false,
          url: "/my/profile", // Link to profile page for security settings
        },
      },
    },
  });

  // Send email notification
  try {
    await sendNewLoginDetectedEmail({
      to: user.email,
      deviceInfo: `${data.device} using ${data.browser} on ${data.os}`,
      location: data.location || "Unknown location",
      time: formatDateTime(new Date()),
    });
  } catch (error) {
    console.error("Failed to send login notification email:", error);
    // Don't fail the whole process if email fails
  }

  return notification;
}