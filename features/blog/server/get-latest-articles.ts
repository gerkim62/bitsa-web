import "server-only";

import { prisma } from "@/lib/prisma";

export async function getLatestArticles(limit: number = 3) {
  const articles = await prisma.article.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
  });

  return articles;
}
