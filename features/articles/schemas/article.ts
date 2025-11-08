import { z } from 'zod';

export const createArticleSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title is too long"),
  body: z.string().min(1, "Article body is required"),
  tags: z.array(z.string()).min(1, "At least one tag is required"),
});

export type CreateArticleInput = z.infer<typeof createArticleSchema>;

export const articleSchema = z.object({
  id: z.number(),
  slug: z.string(),
  title: z.string(),
  body: z.string(),
  tags: z.array(z.string()),
  status: z.enum(['PUBLISHED', 'PENDING_REVIEW', 'REJECTED']),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type Article = z.infer<typeof articleSchema>;