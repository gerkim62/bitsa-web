import { z } from "zod";

export const articleSchema = z.object({
	id: z.number(),
	title: z.string(),
	body: z.string(),
	tags: z.array(z.string()),
	createdAt: z.date(),
	updatedAt: z.date(),
});

export type Article = z.infer<typeof articleSchema>;
