import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import actionClient from "@/lib/safe-action";
import { z } from "zod";

const GetArticleBySlugInputSchema = z.object({
  slug: z.string(),
});

export const getArticleBySlug = actionClient
  .inputSchema(GetArticleBySlugInputSchema)
  .action(async ({ parsedInput }) => {
    try {
      const article = await fetchArticleBySlugWithCaching(parsedInput.slug);

      if (!article) {
        return {
          success: false,
          message: "Article not found.",
          logged: false,
        };
      }

      return {
        success: true,
        message: "Article retrieved successfully.",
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

async function fetchArticleBySlugWithCaching(slug: string) {
  "use cache";

  // Enroll to caching for Article model
  enrollToCaching({ model: "Article" });

  const article = await prisma.article.findUnique({
    where: {
      slug,
      status: "PUBLISHED", // Only fetch published articles
    },
    include: {
      author: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  });

  return article;
}