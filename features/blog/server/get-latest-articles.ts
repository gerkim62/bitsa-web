import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import actionClient from "@/lib/safe-action";
import { z } from "zod";

const GetLatestArticlesInputSchema = z.object({
  limit: z.number().int().min(1).max(100).default(3),
});

export const getLatestArticles = actionClient
  .inputSchema(GetLatestArticlesInputSchema)
  .action(async ({ parsedInput }) => {
    try {
      const articles = await fetchLatestArticlesWithCaching(parsedInput.limit);

      return {
        success: true,
        message: "Latest articles retrieved successfully.",
        payload: articles,
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching latest articles:", error);
      return {
        success: false,
        message: "Failed to retrieve latest articles. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchLatestArticlesWithCaching(limit: number) {
  "use cache";

  // Enroll to caching for Article model
  enrollToCaching({ model: "Article" });

  const articles = await prisma.article.findMany({
    select: {
      id: true,
      slug: true,
      title: true,
      body: true,
      tags: true,
      createdAt: true,
      updatedAt: true,
    },
    where: {
      status: "PUBLISHED",
    },
    orderBy: { createdAt: "desc" },
    take: limit,
  });

  return articles;
}
