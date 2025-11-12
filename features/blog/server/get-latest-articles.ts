import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import actionClient from "@/lib/safe-action";
import { z } from "zod";

const GetLatestArticlesInputSchema = z.object({
  limit: z.number().int().min(1).max(100).default(3),
});

export const getLatestArticles = actionClient
  .inputSchema(GetLatestArticlesInputSchema)
  .action(async ({ parsedInput }) => {
    try {
      const articles = await fetchLatestArticlesWithCaching(parsedInput.limit);

      return {
        success: true,
        message: "Latest articles retrieved successfully.",
        payload: articles,
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching latest articles:", error);
      return {
        success: false,
        message: "Failed to retrieve latest articles. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchLatestArticlesWithCaching(limit: number) {
  "use cache";

  // Enroll to caching for Article model
  enrollToCaching({ model: "Article" });

  const articles = await prisma.article.findMany({
    select: {
      id: true,
      slug: true,
      title: true,
      body: true,
      tags: true,
      createdAt: true,
      updatedAt: true,
    },
    where: {
      status: "PUBLISHED",
    },
    orderBy: { createdAt: "desc" },
    take: limit,
  });

  // Fetch engagement data for all articles in one query
  const articleIds = articles.map(article => article.id);
  const [likesData, commentsData, viewsData] = await Promise.all([
    prisma.articleLike.groupBy({
      by: ['articleId'],
      where: { articleId: { in: articleIds } },
      _count: { articleId: true },
    }),
    prisma.articleComment.groupBy({
      by: ['articleId'],
      where: { articleId: { in: articleIds } },
      _count: { articleId: true },
    }),
    prisma.articleView.groupBy({
      by: ['articleId'],
      where: { articleId: { in: articleIds } },
      _count: { articleId: true },
    }),
  ]);

  // Create maps for quick lookup
  const likesMap = new Map(likesData.map(item => [item.articleId, item._count.articleId]));
  const commentsMap = new Map(commentsData.map(item => [item.articleId, item._count.articleId]));
  const viewsMap = new Map(viewsData.map(item => [item.articleId, item._count.articleId]));

  return articles.map((article) => ({
    id: article.id,
    slug: article.slug,
    title: article.title,
    body: article.body,
    tags: article.tags,
    createdAt: article.createdAt,
    updatedAt: article.updatedAt,
    engagement: {
      likesCount: likesMap.get(article.id) || 0,
      commentsCount: commentsMap.get(article.id) || 0,
      viewsCount: viewsMap.get(article.id) || 0,
    },
  }));
}
