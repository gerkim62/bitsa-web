import "server-only";

import { prisma } from "@/lib/prisma";
import actionClient from "@/lib/safe-action";
import { getArticleEngagementSchema } from "../schemas/engagement";
import { enrollToCaching } from "@/services/caching/utils";

export const getArticleEngagement = actionClient
  .inputSchema(getArticleEngagementSchema)
  .action(async ({ parsedInput }) => {
    try {
      const { articleId } = parsedInput;

      const engagement = await fetchArticleEngagementWithCaching(articleId);

      return {
        success: true,
        message: "Engagement data retrieved successfully",
        payload: engagement,
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching article engagement:", error);
      return {
        success: false,
        message: "Failed to retrieve engagement data. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchArticleEngagementWithCaching(articleId: number) {
  "use cache";

  enrollToCaching({ model: "Article" });

  const [likesCount, commentsCount, viewsCount] = await Promise.all([
    prisma.articleLike.count({
      where: { articleId },
    }),
    prisma.articleComment.count({
      where: { articleId },
    }),
    prisma.articleView.count({
      where: { articleId },
    }),
  ]);

  return {
    likesCount,
    commentsCount,
    viewsCount,
    isLikedByUser: false, // This will be overridden by authenticated version
  };
}