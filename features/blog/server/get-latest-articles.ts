import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";

export async function getLatestArticles(limit: number = 3) {
	return fetchLatestArticlesWithCaching(limit);
}

async function fetchLatestArticlesWithCaching(limit: number = 3) {
	"use cache";

	// Enroll to caching for Article model
	enrollToCaching({ model: "Article" });

	const articles = await prisma.article.findMany({
		orderBy: { createdAt: "desc" },
		take: limit,
	});

	return articles;
}
