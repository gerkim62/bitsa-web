import { prisma } from "@/lib/prisma";

export interface LikeNotificationData {
  articleId: number;
  articleTitle: string;
  articleSlug: string;
  likerId: string;
  likerName: string;
  authorId: string;
}

export async function createLikeNotification(data: LikeNotificationData) {
  const { articleSlug, articleTitle, likerName, authorId } = data;

  // Create in-app notification for the article author with link to article
  const notification = await prisma.notification.create({
    data: {
      title: "Someone Liked Your Article",
      message: `${likerName} liked your article "${articleTitle}". Keep up the great work!`,
      recipientId: authorId,
      link: {
        create: {
          isOutsideApp: false,
          url: `/blog/${articleSlug}`, // Link to the article page using slug
        },
      },
    },
  });

  return notification;
}