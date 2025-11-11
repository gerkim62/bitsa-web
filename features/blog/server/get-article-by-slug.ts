import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import actionClient from "@/lib/safe-action";
import { z } from "zod";
import { getServerSessionWithCaching } from "@/lib/cached-auth-fns";
import { notFound } from "next/navigation";

const GetArticleBySlugInputSchema = z.object({
  slug: z.string(),
});

export const getArticleBySlug = actionClient
  .inputSchema(GetArticleBySlugInputSchema)
  .action(async ({ parsedInput }) => {
    try {
      const session = await getServerSessionWithCaching();
      const article = await fetchArticleBySlugWithCaching(
        parsedInput.slug,
        session?.user
      );

      if (!article) {
        notFound();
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
      throw error; // Re-throw to let Next.js handle it
    }
  });
async function fetchArticleBySlugWithCaching(slug: string, user?: { id: string; role: string }) {
  "use cache";

  enrollToCaching({ model: "Article" });

  // Fetch the article
  const article = await prisma.article.findUnique({
    where: { slug },
    include: {
      author: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  });

  if (!article) {
    return null;
  }

  // Check permissions
  const isPublished = article.status === "PUBLISHED";
  const isOwner = user?.id === article.authorId;
  const isAdmin = user?.role === "ADMIN";

  const canAccess = isPublished || isOwner || isAdmin;

  return canAccess ? article : null;
}