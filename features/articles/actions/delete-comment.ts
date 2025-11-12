"use server";

import { actionClient } from "@/lib/safe-action";
import { deleteCommentSchema } from "../schemas/engagement";
import { purgeCache } from "@/services/caching/utils";
import {
  logActivity,
  ActivityMessages,
} from "@/services/logging/activity-logger";
import { prisma } from "@/lib/prisma";
import { authenticate } from "@/lib/safe-action/middlewares";

export const deleteCommentAction = actionClient
  .use(authenticate)
  .inputSchema(deleteCommentSchema)
  .action(async ({ parsedInput, ctx }) => {
    try {
      const { commentId } = parsedInput;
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
          message: "You can only delete your own comments",
          logged: true,
        };
      }

      // Delete the comment
      await prisma.articleComment.delete({
        where: { id: commentId },
      });

      // Purge cache for the article
      purgeCache({
        model: "Article",
        mode: "immediate",
      });

      // Log the activity
      logActivity({
        actorId: userId,
        ...ActivityMessages.commentDeleted({
          articleId: comment.articleId,
          commentId,
        }),
      });

      return {
        success: true,
        message: "Comment deleted successfully",
        payload: null,
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error deleting comment:", error);
      return {
        success: false,
        message: "Failed to delete comment. Please try again later.",
        logged: true,
      };
    }
  });
