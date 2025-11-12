import { z } from 'zod';

export const likeArticleSchema = z.object({
  articleId: z.number().int().positive(),
});

export const unlikeArticleSchema = z.object({
  articleId: z.number().int().positive(),
});

export const commentOnArticleSchema = z.object({
  articleId: z.number().int().positive(),
  content: z.string().min(1, "Comment cannot be empty").max(1000, "Comment is too long"),
});

export const editCommentSchema = z.object({
  commentId: z.number().int().positive(),
  content: z
    .string()
    .min(1, "Comment cannot be empty")
    .max(1000, "Comment is too long"),
});

export const deleteCommentSchema = z.object({
  commentId: z.number().int().positive(),
});

export const recordViewSchema = z.object({
  articleId: z.number().int().positive(),
  slug: z.string().min(1),
});

export const getArticleEngagementSchema = z.object({
  articleId: z.number().int().positive(),
  userId: z.string().optional(),
});

export const getArticleCommentsSchema = z.object({
  articleId: z.number().int().positive(),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(50).default(10),
});

export type LikeArticleInput = z.infer<typeof likeArticleSchema>;
export type UnlikeArticleInput = z.infer<typeof unlikeArticleSchema>;
export type CommentOnArticleInput = z.infer<typeof commentOnArticleSchema>;
export type EditCommentInput = z.infer<typeof editCommentSchema>;
export type DeleteCommentInput = z.infer<typeof deleteCommentSchema>;
export type RecordViewInput = z.infer<typeof recordViewSchema>;
export type GetArticleEngagementInput = z.infer<typeof getArticleEngagementSchema>;
export type GetArticleCommentsInput = z.infer<typeof getArticleCommentsSchema>;

export const articleCommentSchema = z.object({
  id: z.number(),
  content: z.string(),
  commentedAt: z.date(),
  commenter: z.object({
    id: z.string(),
    name: z.string().nullable(),
    email: z.string(),
    image: z.string().nullable(),
  }),
});

export const articleEngagementSchema = z.object({
  likesCount: z.number(),
  commentsCount: z.number(),
  viewsCount: z.number(),
  isLikedByUser: z.boolean(),
});

export type ArticleComment = z.infer<typeof articleCommentSchema>;
export type ArticleEngagement = z.infer<typeof articleEngagementSchema>;