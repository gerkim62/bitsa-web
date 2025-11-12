import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import {
  articleFiltersSchema,
  type ArticleFilters,
} from "../schemas/article-filters";
import { createPaginationMeta } from "@/shared/pagination/utils";
import actionClient from "@/lib/safe-action";

export const getFilteredArticles = actionClient
  .inputSchema(articleFiltersSchema)
  .action(async ({ parsedInput: filters }) => {
    try {
      const { articles, meta } = await fetchFilteredArticlesWithCaching(filters);

      return {
        success: true,
        message: "Articles retrieved successfully.",
        payload: articles,
        pagination: meta,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching filtered articles:", error);
      return {
        success: false,
        message: "Failed to retrieve articles. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchFilteredArticlesWithCaching(filters: ArticleFilters) {
  "use cache";

  const { q, page, limit } = filters;

  // Calculate offset
  const offset = (page - 1) * limit;

  // Build where clause
  const where = {
    status: "PUBLISHED" as const,
    ...(q
      ? {
          OR: [
            { title: { contains: q, mode: "insensitive" as const } },
            { body: { contains: q, mode: "insensitive" as const } },
            { tags: { has: q } },
          ],
        }
      : {}),
  };

  // Enroll to caching for Article model
  enrollToCaching({ model: "Article" });

  // Fetch articles with pagination
  const [articles, total] = await Promise.all([
    prisma.article.findMany({
      select: {
        id: true,
        slug: true,
        title: true,
        body: true,
        tags: true,
        createdAt: true,
        updatedAt: true,
      },
      where,
      orderBy: { createdAt: "desc" },
      skip: offset,
      take: limit,
    }),
    prisma.article.count({ where }),
  ]);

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

  const meta = createPaginationMeta({ page, limit, total });

  return {
    articles: articles.map((article) => ({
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
    })),
    meta,
  };
}
