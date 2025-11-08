import "server-only";

import { z } from "zod";
import { getServerSessionWithCaching } from "@/lib/cached-auth-fns";
import { prisma } from "@/lib/prisma";
import { createPaginationMeta } from "@/shared/pagination/utils";

const GetArticlesInputSchema = z
  .object({
    status: z
      .enum(["all", "PUBLISHED", "PENDING_REVIEW", "REJECTED"])
      .optional(),
    page: z.number().int().min(1).catch(1),
    limit: z.number().int().min(1).max(100).catch(10),
  })
  .transform((data) => ({
    ...data,
    offset: (data.page - 1) * data.limit,
  }));

export type GetArticlesInput = z.input<typeof GetArticlesInputSchema>;

export const getArticles = async (input: GetArticlesInput) => {
  const session = await getServerSessionWithCaching();

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const validatedInput = GetArticlesInputSchema.parse(input);
  const { status, page, limit, offset } = validatedInput;

  const where = {
    authorId: session.user.id,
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

  const meta = createPaginationMeta({ page, limit, total });

  return {
    data: articles.map((article) => ({
      id: article.id,
      slug: article.slug,
      title: article.title,
      body: article.body,
      tags: article.tags,
      status: article.status,
      createdAt: article.createdAt.toISOString(),
      updatedAt: article.updatedAt.toISOString(),
    })),
    meta,
  };
};

export const getArticleCounts = async () => {
  const session = await getServerSessionWithCaching();

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const where = {
    authorId: session.user.id,
  };

  const [all, published, pending, rejected] = await Promise.all([
    prisma.article.count({ where }),
    prisma.article.count({ where: { ...where, status: "PUBLISHED" } }),
    prisma.article.count({ where: { ...where, status: "PENDING_REVIEW" } }),
    prisma.article.count({ where: { ...where, status: "REJECTED" } }),
  ]);

  return {
    all,
    PUBLISHED: published,
    PENDING_REVIEW: pending,
    REJECTED: rejected,
  };
};
