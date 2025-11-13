"use server";

import { actionClient } from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { commentOnArticleSchema } from "../schemas/engagement";
import { prisma } from "@/lib/prisma";
import { purgeCache } from "@/services/caching/utils";
import { createCommentNotification } from "@/features/notifications/server/comment";

export const commentOnArticleAction = actionClient
  .use(authenticate)
  .inputSchema(commentOnArticleSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { articleId, content } = parsedInput;
    const { session } = ctx;

    try {
      // Check if article exists
      const article = await prisma.article.findUnique({
        where: {
          id: articleId,
        },
        select: {
          id: true,
          title: true,
          slug: true,
          authorId: true,
        },
      });

      if (!article) {
        return {
          success: false,
          message: "Article not found.",
          logged: true,
        };
      }

      // Create the comment
      const comment = await prisma.articleComment.create({
        data: {
          articleId,
          commenterId: session.user.id,
          content,
        },
        include: {
          commenter: {
            select: {
              id: true,
              name: true,
              email: true,
              image: true,
            },
          },
        },
      });

      // Purge cache for Article model since engagement changed
      await purgeCache({ model: "Article", mode: "immediate" });

      // Create notification for the article author (if commenter is not the author)
      if (article.authorId !== session.user.id) {
        try {
          await createCommentNotification({
            articleId,
            articleTitle: article.title,
            articleSlug: article.slug,
            commenterId: session.user.id,
            commenterName: session.user.name,
            authorId: article.authorId,
          });
        } catch (error) {
          console.error("Failed to create comment notification:", error);
          // Don't fail the action if notification fails
        }
      }

      return {
        success: true,
        message: "Comment added successfully.",
        payload: {
          id: comment.id,
          content: comment.content,
          commentedAt: comment.commentedAt,
          commenter: comment.commenter,
        },
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error commenting on article:", error);
      return {
        success: false,
        message: "Failed to add comment. Please try again.",
        logged: true,
      };
    }
  });