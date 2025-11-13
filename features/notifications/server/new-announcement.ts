import { prisma } from "@/lib/prisma";

export interface NewAnnouncementNotificationData {
  announcementTitle: string;
}

export async function createNewAnnouncementNotification(data: NewAnnouncementNotificationData) {
  const { announcementTitle } = data;

  const title = "New Announcement";
  const message = `A new announcement "${announcementTitle}" has been posted. Check it out!`;

  // Get all users
  const allUsers = await prisma.user.findMany({
    select: { id: true },
  });

  // Create notifications for all users
  const notifications = await Promise.all(
    allUsers.map(user =>
      prisma.notification.create({
        data: {
          title,
          message,
          recipientId: user.id,
          link: {
            create: {
              isOutsideApp: false,
              url: "/announcements",
            },
          },
        },
      })
    )
  );

  return notifications;
}