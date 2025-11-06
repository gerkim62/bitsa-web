import { z } from "zod";

export const articleFiltersSchema = z.object({
	q: z.string().default(""),
	page: z.coerce.number().int().positive().default(1),
	limit: z.coerce.number().int().min(1).max(100).default(12),
});

export type ArticleFilters = z.infer<typeof articleFiltersSchema>;
