import "server-only";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import actionClient from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { enrollToCaching } from "@/services/caching/utils";

const GetArticleBySlugInputSchema = z.object({
  slug: z.string().min(1),
});

export type GetArticleBySlugInput = z.input<typeof GetArticleBySlugInputSchema>;

export const getArticleBySlug = actionClient
  .use(authenticate)
  .inputSchema(GetArticleBySlugInputSchema)
  .action(async ({ parsedInput, ctx }) => {
    try {
      const article = await fetchArticleBySlugWithCaching(
        parsedInput.slug,
        ctx.session.user.id
      );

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
        payload: article,
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching article by slug:", error);
      return {
        success: false,
        message: "Failed to retrieve article. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchArticleBySlugWithCaching(slug: string, authorId: string) {
  "use cache";

  enrollToCaching({ model: "Article" });

  const article = await prisma.article.findFirst({
    where: {
      slug,
      authorId,
    },
  });

  if (!article) {
    return null;
  }

  return {
    id: article.id,
    slug: article.slug,
    title: article.title,
    body: article.body,
    tags: article.tags,
    status: article.status,
    createdAt: article.createdAt,
    updatedAt: article.updatedAt,
  };
}