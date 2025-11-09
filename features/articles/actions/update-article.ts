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
  .schema(updateArticleWithIdSchema)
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

      // Only allow editing if status is PENDING_REVIEW or REJECTED
      if (existingArticle.status === "PUBLISHED") {
        return {
          success: false,
          message: "Cannot edit a published article.",
          logged: true,
        };
      }

      const article = await prisma.article.update({
        where: { id },
        data: updateData,
      });

      // Log the activity - determine what changed
      const changes: string[] = [];
      if (updateData.title && updateData.title !== existingArticle.title) changes.push("title");
      if (updateData.body && updateData.body !== existingArticle.body) changes.push("content");
      if (updateData.tags && JSON.stringify(updateData.tags) !== JSON.stringify(existingArticle.tags)) changes.push("tags");

      if (changes.length > 0) {
        logActivity({
          actorId: session.user.id,
          ...ActivityMessages.articleUpdated(
            session.user.name,
            existingArticle.title,
            changes
          ),
        });
      }

      // Purge cache for the specific article and general Article model
      await purgeCache([{ model: "Article", id, mode: "immediate" }]);

      return {
        success: true,
        message: "Article updated successfully.",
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
