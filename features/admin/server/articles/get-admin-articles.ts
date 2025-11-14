import "server-only";

import { adminArticlesFilterSchema } from "@/features/articles/schemas/admin-article";
import { prisma } from "@/lib/prisma";
import actionClient from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { enrollToCaching } from "@/services/caching/utils";
import { createPaginationMeta } from "@/shared/pagination/utils";
import { z } from "zod";

const GetAdminArticlesInputSchema = adminArticlesFilterSchema
  .extend({
    page: z.number().int().min(1).catch(1),
    limit: z.number().int().min(1).max(100).catch(10),
  })
  .transform((data) => ({
    ...data,
    offset: (data.page - 1) * data.limit,
  }));

export type GetAdminArticlesInput = z.input<typeof GetAdminArticlesInputSchema>;

export const getAdminArticles = actionClient
  .use(authorize("ADMIN"))
  .inputSchema(GetAdminArticlesInputSchema)
  .action(async ({ parsedInput, ctx }) => {
    // Check if user is admin
    if (ctx.session.user.role !== "ADMIN") {
      return {
        success: false,
        message: "Access denied. Admin privileges required.",
        logged: true,
      };
    }

    try {
      const result = await fetchAdminArticlesWithCaching(parsedInput);

      return {
        success: true,
        message: "Articles retrieved successfully",
        payload: result.articles,
        pagination: result.meta,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching admin articles:", error);
      return {
        success: false,
        message: "Failed to retrieve articles. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchAdminArticlesWithCaching(
  input: {
    status: "all" | "DRAFT" | "PUBLISHED" | "PENDING_REVIEW" | "REJECTED";
    page: number;
    limit: number;
    offset: number;
    sortBy: "createdAt" | "updatedAt" | "title" | "status";
    sortOrder: "asc" | "desc";
  }
) {
  "use cache";

  enrollToCaching({ model: "Article" });

  const { status, page, limit, offset, sortBy, sortOrder } = input;

  const where = status === "all" ? { status: { notIn: ["DRAFT" as const] } } : { status };

  const orderBy = {
    [sortBy]: sortOrder,
  };

  const [articles, total] = await Promise.all([
    prisma.article.findMany({
      where,
      include: {
        author: {
          select: {
            name: true,
            email: true,
          },
        },
      },
      orderBy,
      skip: offset,
      take: limit,
    }),
    prisma.article.count({ where }),
  ]);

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
      author: article.author,
    })),
    meta,
  };
}