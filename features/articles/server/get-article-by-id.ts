import "server-only";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import actionClient from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";

const GetArticleByIdInputSchema = z.object({
  id: z.number().int().positive(),
});

export type GetArticleByIdInput = z.input<typeof GetArticleByIdInputSchema>;

export const getArticleById = actionClient
  .use(authenticate)
  .inputSchema(GetArticleByIdInputSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { id } = parsedInput;
    const { session } = ctx;

    const article = await prisma.article.findFirst({
      where: {
        id,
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
