import { prisma } from "@/lib/prisma";

export interface SecurityUpdateNotificationData {
  userId: string;
  changeType: string;
  details: string;
}

export async function createSecurityUpdateNotification(data: SecurityUpdateNotificationData) {
  const { userId, changeType, details } = data;

  const title = "Security Update";
  const message = `Your account security has been updated: ${changeType}. ${details}`;

  // Create in-app notification
  const notification = await prisma.notification.create({
    data: {
      title,
      message,
      recipientId: userId,
      link: {
        create: {
          isOutsideApp: false,
          url: "/my/profile",
        },
      },
    },
  });

  return notification;
}