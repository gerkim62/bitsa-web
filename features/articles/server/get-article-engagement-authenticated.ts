import "server-only";

import { prisma } from "@/lib/prisma";
import actionClient from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { getArticleEngagementSchema } from "../schemas/engagement";
import { enrollToCaching } from "@/services/caching/utils";

export const getArticleEngagementAuthenticated = actionClient
  .use(authenticate)
  .inputSchema(getArticleEngagementSchema)
  .action(async ({ parsedInput, ctx }) => {
    try {
      const { articleId } = parsedInput;
      const { session } = ctx;

      const engagement = await fetchArticleEngagementWithCaching(articleId, session.user.id);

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

async function fetchArticleEngagementWithCaching(articleId: number, userId: string) {
  "use cache";

  enrollToCaching({ model: "Article" });

  const [likesCount, commentsCount, viewsCount, userLike] = await Promise.all([
    prisma.articleLike.count({
      where: { articleId },
    }),
    prisma.articleComment.count({
      where: { articleId },
    }),
    prisma.articleView.count({
      where: { articleId },
    }),
    prisma.articleLike.findUnique({
      where: {
        articleId_likerId: {
          articleId,
          likerId: userId,
        },
      },
    }),
  ]);

  return {
    likesCount,
    commentsCount,
    viewsCount,
    isLikedByUser: !!userLike,
  };
}