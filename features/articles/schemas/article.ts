import { z } from 'zod';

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