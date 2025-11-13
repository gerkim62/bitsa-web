import { prisma } from "@/lib/prisma";

export interface NewEventNotificationData {
  eventName: string;
  eventDate: Date;
}

export async function createNewEventNotification(data: NewEventNotificationData) {
  const { eventName, eventDate } = data;

  const title = "New Event Added";
  const message = `A new event "${eventName}" has been added for ${eventDate.toLocaleDateString()}. Check it out!`;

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
              url: "/events",
            },
          },
        },
      })
    )
  );

  return notifications;
}