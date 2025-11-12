import { z } from "zod";

export const articleSchema = z.object({
	id: z.number(),
	slug: z.string(),
	title: z.string(),
	body: z.string(),
	tags: z.array(z.string()),
	createdAt: z.date(),
	updatedAt: z.date(),
	engagement: z.object({
		likesCount: z.number(),
		commentsCount: z.number(),
		viewsCount: z.number(),
	}).optional(),
});

export type Article = z.infer<typeof articleSchema>;
