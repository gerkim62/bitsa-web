import "server-only";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createPaginationMeta } from "@/shared/pagination/utils";
import actionClient from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { enrollToCaching } from "@/services/caching/utils";

const GetArticlesInputSchema = z
  .object({
    status: z
      .enum(["all", "DRAFT", "PUBLISHED", "PENDING_REVIEW", "REJECTED"])
      .optional(),
    page: z.number().int().min(1).catch(1),
    limit: z.number().int().min(1).max(100).catch(10),
  })
  .transform((data) => ({
    ...data,
    offset: (data.page - 1) * data.limit,
  }));

export type GetArticlesInput = z.input<typeof GetArticlesInputSchema>;

export const getArticles = actionClient
  .use(authenticate)
  .inputSchema(GetArticlesInputSchema)
  .action(async ({ parsedInput, ctx }) => {
    try {
      const result = await fetchArticlesWithCaching(
        parsedInput,
        ctx.session.user.id
      );

      return {
        success: true,
        message: "Articles retrieved successfully",
        payload: result.articles,
        pagination: result.meta,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching articles:", error);
      return {
        success: false,
        message: "Failed to retrieve articles. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchArticlesWithCaching(
  input: { status?: "all" | "DRAFT" | "PUBLISHED" | "PENDING_REVIEW" | "REJECTED"; page: number; limit: number; offset: number },
  authorId: string
) {
  "use cache";

  enrollToCaching({ model: "Article" });

  const { status, page, limit, offset } = input;

  const where = {
    authorId,
    ...(status !== "all" && { status }),
  };

  const [articles, total] = await Promise.all([
    prisma.article.findMany({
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
      status: article.status,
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

export const getArticleCounts = actionClient
  .use(authenticate)
  .action(async ({ ctx }) => {
    try {
      const counts = await fetchArticleCountsWithCaching(ctx.session.user.id);

      return {
        success: true,
        message: "Article counts retrieved successfully",
        payload: counts,
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching article counts:", error);
      return {
        success: false,
        message: "Failed to retrieve article counts. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchArticleCountsWithCaching(authorId: string) {
  "use cache";

  enrollToCaching({ model: "Article" });

  const where = {
    authorId,
  };

  const [all, draft, published, pending, rejected] = await Promise.all([
    prisma.article.count({ where }),
    prisma.article.count({ where: { ...where, status: "DRAFT" } }),
    prisma.article.count({ where: { ...where, status: "PUBLISHED" } }),
    prisma.article.count({ where: { ...where, status: "PENDING_REVIEW" } }),
    prisma.article.count({ where: { ...where, status: "REJECTED" } }),
  ]);

  return {
    all,
    DRAFT: draft,
    PUBLISHED: published,
    PENDING_REVIEW: pending,
    REJECTED: rejected,
  };
}
