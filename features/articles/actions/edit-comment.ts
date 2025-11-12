"use server";

import { actionClient } from "@/lib/safe-action";
import { editCommentSchema } from "../schemas/engagement";
import { purgeCache } from "@/services/caching/utils";
import {
  logActivity,
  ActivityMessages,
} from "@/services/logging/activity-logger";
import { prisma } from "@/lib/prisma";
import { authenticate } from "@/lib/safe-action/middlewares";

export const editCommentAction = actionClient
  .use(authenticate)
  .inputSchema(editCommentSchema)
  .action(async ({ parsedInput, ctx }) => {
    try {
      const { commentId, content } = parsedInput;
      const userId = ctx.session.user.id;

      // First check if the comment exists and belongs to the user
      const comment = await prisma.articleComment.findUnique({
        where: { id: commentId },
        include: { article: true },
      });

      if (!comment) {
        return {
          success: false,
          message: "Comment not found",
          logged: true,
        };
      }

      if (comment.commenterId !== userId) {
        return {
          success: false,
          message: "You can only edit your own comments",
          logged: true,
        };
      }

      // Update the comment
      const updatedComment = await prisma.articleComment.update({
        where: { id: commentId },
        data: { content },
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

      // Purge cache for the article
      purgeCache({
        model: "Article",
        mode: "immediate",
      });

      // Log the activity
      logActivity({
        actorId: userId,
        ...ActivityMessages.commentEdited({
          articleId: comment.articleId,
          commentId,
        }),
      });

      return {
        success: true,
        message: "Comment updated successfully",
        payload: {
          id: updatedComment.id,
          content: updatedComment.content,
          commentedAt: updatedComment.commentedAt,
          commenter: {
            id: updatedComment.commenter.id,
            name: updatedComment.commenter.name,
            email: updatedComment.commenter.email,
            image: updatedComment.commenter.image,
          },
        },
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error editing comment:", error);
      return {
        success: false,
        message: "Failed to update comment. Please try again later.",
        logged: true,
      };
    }
  });
