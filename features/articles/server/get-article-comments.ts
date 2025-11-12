import "server-only";

import { prisma } from "@/lib/prisma";
import actionClient from "@/lib/safe-action";
import { getArticleCommentsSchema } from "../schemas/engagement";
import { enrollToCaching } from "@/services/caching/utils";
import { createPaginationMeta } from "@/shared/pagination/utils";

export const getArticleComments = actionClient
  .inputSchema(getArticleCommentsSchema)
  .action(async ({ parsedInput }) => {
    try {
      const { articleId, page, limit } = parsedInput;

      const comments = await fetchArticleCommentsWithCaching(articleId, page, limit);

      return {
        success: true,
        message: "Comments retrieved successfully",
        payload: comments.data,
        pagination: comments.meta,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching article comments:", error);
      return {
        success: false,
        message: "Failed to retrieve comments. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchArticleCommentsWithCaching(articleId: number, page: number, limit: number) {
  "use cache";

  enrollToCaching({ model: "Article" });

  const skip = (page - 1) * limit;

  const [comments, total] = await Promise.all([
    prisma.articleComment.findMany({
      where: { articleId },
      include: {
        commenter: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
          },
        },
      },
      orderBy: { commentedAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.articleComment.count({
      where: { articleId },
    }),
  ]);

  const meta = createPaginationMeta({ page, limit, total });

  return {
    data: comments.map(comment => ({
      id: comment.id,
      content: comment.content,
      commentedAt: comment.commentedAt,
      commenter: comment.commenter,
    })),
    meta,
  };
}