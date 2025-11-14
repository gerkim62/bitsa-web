import { z } from 'zod';

export const createArticleSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title is too long"),
  body: z.string().min(1, "Article body is required"),
  tags: z.array(z.string()).min(1, "At least one tag is required"),
});

export const updateArticleSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(200, "Title is too long")
    .optional(),
  body: z.string().min(1, "Article body is required").optional(),
  tags: z.array(z.string()).min(1, "At least one tag is required").optional(),
});

export type UpdateArticleInput = z.infer<typeof updateArticleSchema>;

export const articleSchema = z.object({
  id: z.number(),
  slug: z.string(),
  title: z.string(),
  body: z.string(),
  tags: z.array(z.string()),
  status: z.enum(['DRAFT', 'PUBLISHED', 'PENDING_REVIEW', 'REJECTED']),
  createdAt: z.date(),
  updatedAt: z.date(),
  engagement: z.object({
    likesCount: z.number(),
    commentsCount: z.number(),
    viewsCount: z.number(),
  }).optional(),
});

export type Article = z.infer<typeof articleSchema>;