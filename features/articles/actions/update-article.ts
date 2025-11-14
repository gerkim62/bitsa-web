"use server";

import { z } from "zod";
import { actionClient } from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { updateArticleSchema } from "../schemas/article";
import { prisma } from "@/lib/prisma";
import { purgeCache } from "@/services/caching/utils";
import { logActivity, ActivityMessages } from "@/services/logging/activity-logger";

const updateArticleWithIdSchema = updateArticleSchema.extend({
  id: z.number().int().positive(),
});

export const updateArticleAction = actionClient
  .use(authenticate)
  .inputSchema(updateArticleWithIdSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { id, ...updateData } = parsedInput;
    const { session } = ctx;

    try {
      // First check if the article exists and belongs to the user
      const existingArticle = await prisma.article.findFirst({
        where: {
          id,
          authorId: session.user.id,
        },
      });

      if (!existingArticle) {
        return {
          success: false,
          message: "Article not found or you don't have permission to edit it.",
          logged: true,
        };
      }

      // Only allow editing if status is DRAFT or REJECTED
      if (existingArticle.status !== "DRAFT" && existingArticle.status !== "REJECTED") {
        return {
          success: false,
          message: "Only draft and rejected articles can be edited.",
          logged: true,
        };
      }

      const article = await prisma.article.update({
        where: { id },
        data: {
          ...updateData,
          status: "DRAFT", // Always set status to DRAFT when editing
        },
      });

      // Log the activity
      const beforeData = {
        title: existingArticle.title,
        body: existingArticle.body,
        tags: existingArticle.tags,
        status: existingArticle.status,
      };

      const afterData = {
        title: article.title,
        body: article.body,
        tags: article.tags,
        status: article.status,
      };

      logActivity({
        actorId: session.user.id,
        ...ActivityMessages.articleUpdated({
          title: article.title,
          before: beforeData,
          after: afterData,
        }),
      });

      // Purge cache for the specific article and general Article model
      await purgeCache([{ model: "Article", id, mode: "immediate" }]);

      return {
        success: true,
        message: "Article updated, resubmit for review.",
        payload: {
          id: article.id,
          slug: article.slug,
        },
        pagination: false,
        logged: true,
      };
    } catch (error) {
      console.error("Error updating article:", error);
      return {
        success: false,
        message: "Failed to update article. Please try again.",
        logged: true,
      };
    }
  });
