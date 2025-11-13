import { prisma } from "@/lib/prisma";

export interface ArticleStatusNotificationData {
  articleId: number;
  authorId: string;
  oldStatus: string;
  newStatus: string;
  articleTitle: string;
  articleSlug: string;
}

export async function createArticleStatusNotification(data: ArticleStatusNotificationData) {
  const { authorId, oldStatus, newStatus, articleTitle, articleSlug } = data;

  let title: string;
  let message: string;

  if (newStatus === "PUBLISHED") {
    title = "Article Published!";
    message = `Great news! Your article "${articleTitle}" has been published and is now live.`;
  } else if (newStatus === "REJECTED") {
    title = "Article Review Complete";
    message = `Your article "${articleTitle}" has been reviewed. Unfortunately, it doesn't meet our current publishing criteria. You can edit and resubmit it for review.`;
  } else if (newStatus === "PENDING_REVIEW") {
    title = "Article Submitted for Review";
    message = `Your article "${articleTitle}" has been submitted and is now under review. We'll notify you once the review is complete.`;
  } else {
    // Fallback for any other status changes
    title = "Article Status Updated";
    message = `Your article "${articleTitle}" status has changed from ${oldStatus} to ${newStatus}.`;
  }

  // Create in-app notification with link to article
  const notification = await prisma.notification.create({
    data: {
      title,
      message,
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