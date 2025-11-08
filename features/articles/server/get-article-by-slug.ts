import "server-only";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import actionClient from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";

const GetArticleBySlugInputSchema = z.object({
  slug: z.string().min(1),
});

export type GetArticleBySlugInput = z.input<typeof GetArticleBySlugInputSchema>;

export const getArticleBySlug = actionClient
  .use(authenticate)
  .inputSchema(GetArticleBySlugInputSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { slug } = parsedInput;
    const { session } = ctx;

    const article = await prisma.article.findFirst({
      where: {
        slug,
        authorId: session.user.id,
      },
    });

    if (!article) {
      return {
        success: false,
        message: "Article not found or you don't have permission to view it.",
        logged: true,
      };
    }

    return {
      success: true,
      message: "Article retrieved successfully",
      payload: {
        id: article.id,
        slug: article.slug,
        title: article.title,
        body: article.body,
        tags: article.tags,
        status: article.status,
        createdAt: article.createdAt.toISOString(),
        updatedAt: article.updatedAt.toISOString(),
      },
      pagination: false,
      logged: false,
    };
  });