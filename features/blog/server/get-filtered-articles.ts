import "server-only";

import { prisma } from "@/lib/prisma";
import type { ArticleFilters } from "../schemas/article-filters";
import type { PaginatedResponse } from "@/shared/pagination/schema";
import type { Article } from "../schemas/article";

export async function getFilteredArticles(
	filters: ArticleFilters
): Promise<PaginatedResponse<Article>> {
	const { q, page, limit } = filters;

	// Calculate offset
	const offset = (page - 1) * limit;

	// Build where clause
	const where = q
		? {
				OR: [
					{ title: { contains: q, mode: "insensitive" as const } },
					{ body: { contains: q, mode: "insensitive" as const } },
					{ tags: { has: q } },
				],
		  }
		: {};

	// Fetch articles with pagination
	const [articles, total] = await Promise.all([
		prisma.article.findMany({
			where,
			orderBy: { createdAt: "desc" },
			skip: offset,
			take: limit,
		}),
		prisma.article.count({ where }),
	]);

	// Calculate pagination metadata
	const totalPages = Math.ceil(total / limit);

	return {
		data: articles,
		meta: {
			page,
			limit,
			total,
			totalPages,
			hasNext: page < totalPages,
			hasPrev: page > 1,
		},
	};
}
