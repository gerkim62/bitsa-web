import { z } from 'zod';

export const changeArticleStatusSchema = z.object({
  id: z.number().int().positive(),
  status: z.enum(['DRAFT', 'PUBLISHED', 'PENDING_REVIEW', 'REJECTED']),
});

export const adminArticlesFilterSchema = z.object({
  status: z.enum(['all', 'DRAFT', 'PUBLISHED', 'PENDING_REVIEW', 'REJECTED']).optional().default('all'),
  page: z.number().int().min(1).optional().default(1),
  limit: z.number().int().min(1).max(100).optional().default(10),
  sortBy: z.enum(['createdAt', 'updatedAt', 'title', 'status']).optional().default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
});

export type ChangeArticleStatusInput = z.infer<typeof changeArticleStatusSchema>;
export type AdminArticlesFilterInput = z.infer<typeof adminArticlesFilterSchema>;