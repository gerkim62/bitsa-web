"use server";

import { actionClient } from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { purgeCache } from "@/services/caching/utils";
import {
  logActivity,
  ActivityMessages,
} from "@/services/logging/activity-logger";

const authenticatedAction = actionClient.use(authenticate);

const SubmitForReviewSchema = z.object({
  articleId: z.number().int().positive(),
});

export const submitArticleForReview = authenticatedAction
  .inputSchema(SubmitForReviewSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { articleId } = parsedInput;

    try {
      // First check if the article exists and belongs to the user
      const existingArticle = await prisma.article.findFirst({
        where: {
          id: articleId,
          authorId: ctx.session.user.id,
        },
      });

      if (!existingArticle) {
        return {
          success: false,
          message: "Article not found or you don't have permission to submit it.",
          logged: true,
        };
      }

      // Only allow submitting if status is DRAFT
      if (existingArticle.status !== "DRAFT") {
        return {
          success: false,
          message: "Only draft articles can be submitted for review.",
          logged: true,
        };
      }

      const article = await prisma.article.update({
        where: { id: articleId },
        data: { status: "PENDING_REVIEW" },
      });

      // Log the activity
      logActivity({
        actorId: ctx.session.user.id,
        ...ActivityMessages.articleStatusChanged({
          title: article.title,
          authorName: ctx.session.user.name ,
          authorEmail: ctx.session.user.email ,
          before: { status: "DRAFT" },
          after: { status: "PENDING_REVIEW" },
        }),
      });

      // Purge cache for the article
       purgeCache([{ model: "Article", id: article.id, mode: "immediate" }]);

      return {
        success: true,
        message: "Article submitted for review successfully.",
        payload: {
          id: article.id,
          slug: article.slug,
        },
        pagination: false,
        logged: true,
      };
    } catch (error) {
      console.error("Error submitting article for review:", error);
      return {
        success: false,
        message: "Failed to submit article for review. Please try again.",
        logged: true,
      };
    }
  });