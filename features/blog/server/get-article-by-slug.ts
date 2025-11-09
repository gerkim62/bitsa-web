import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import actionClient from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { z } from "zod";

const GetArticleBySlugInputSchema = z.object({
  slug: z.string(),
});

export const getArticleBySlug = actionClient
  .use(authenticate)
  .inputSchema(GetArticleBySlugInputSchema)
  .action(async ({ parsedInput, ctx }) => {
    try {
      const article = await fetchArticleBySlugWithCaching(parsedInput.slug, ctx.session?.user);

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

async function fetchArticleBySlugWithCaching(slug: string, user?: { id: string; role: string }) {
  "use cache";

  // Enroll to caching for Article model
  enrollToCaching({ model: "Article" });

  // Build where clause based on user permissions
  const where: {
    slug: string;
    status?: "PUBLISHED" | "PENDING_REVIEW" | "REJECTED";
  } = { slug };

  // If user is not authenticated, only show published articles
  if (!user) {
    where.status = "PUBLISHED";
  } else {
    // If user is authenticated, check permissions
    const isAdmin = user.role === "ADMIN";

    if (!isAdmin) {
      // If not admin, check if user is the owner
      const article = await prisma.article.findUnique({
        where: { slug },
        select: { authorId: true, status: true },
      });

      if (!article) {
        return null;
      }

      // Allow access if user is the owner OR article is published
      if (article.authorId !== user.id && article.status !== "PUBLISHED") {
        return null;
      }
    }
    // If admin, allow access to all articles regardless of status
  }

  const article = await prisma.article.findUnique({
    where,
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