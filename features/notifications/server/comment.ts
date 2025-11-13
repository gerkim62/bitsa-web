import { prisma } from "@/lib/prisma";

export interface CommentNotificationData {
  articleId: number;
  articleTitle: string;
  articleSlug: string;
  commenterId: string;
  commenterName: string;
  authorId: string;
}

export async function createCommentNotification(data: CommentNotificationData) {
  const { articleSlug, articleTitle, commenterName, authorId } = data;

  // Create in-app notification for the article author with link to article
  const notification = await prisma.notification.create({
    data: {
      title: "New Comment on Your Article",
      message: `${commenterName} commented on your article "${articleTitle}". Check it out!`,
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