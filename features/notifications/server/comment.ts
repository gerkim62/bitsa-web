import { prisma } from "@/lib/prisma";

export interface CommentNotificationData {
  articleId: number;
  articleTitle: string;
  commenterId: string;
  commenterName: string;
  authorId: string;
}

export async function createCommentNotification(data: CommentNotificationData) {
  const { articleTitle, commenterName, authorId } = data;

  // Create in-app notification for the article author
  const notification = await prisma.notification.create({
    data: {
      title: "New Comment on Your Article",
      message: `${commenterName} commented on your article "${articleTitle}". Check it out!`,
      recipientId: authorId,
    },
  });

  return notification;
}