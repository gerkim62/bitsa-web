"use server";
import { prisma } from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { changeArticleStatusSchema } from "@/features/articles/schemas/admin-article";
import { purgeCache } from "@/services/caching/utils";
import {
  logActivity,
  ActivityMessages,
} from "@/services/logging/activity-logger";

export const changeArticleStatus = actionClient
  .inputSchema(changeArticleStatusSchema)
  .use(authorize("ADMIN"))
  .action(async ({ parsedInput: { id, status }, ctx }) => {
    try {
      // Get the article before updating for logging
      const articleBefore = await prisma.article.findUnique({
        where: { id },
        select: {
          id: true,
          title: true,
          status: true,
          author: { select: { name: true, email: true } }
        },
      });

      if (!articleBefore) {
        return {
          success: false,
          message: "Article not found.",
          logged: false,
        };
      }

      // Update the article status
      const updatedArticle = await prisma.article.update({
        where: { id },
        data: { status },
        select: {
          id: true,
          title: true,
          status: true,
          slug: true,
          updatedAt: true,
        },
      });

      // Log the activity
      const currentUser = await prisma.user.findUnique({
        where: { id: ctx.session.user.id },
        select: { name: true },
      });

      if (currentUser) {
        logActivity({
          actorId: ctx.session.user.id,
          ...ActivityMessages.articleStatusChanged(
            currentUser.name,
            articleBefore.title,
            articleBefore.author.name,
            articleBefore.author.email,
            { status: articleBefore.status }, // before object
            { status: status } // after object
          ),
        });
      }

      // Purge cache for the article (immediate mode since admin page uses this data)
      purgeCache([
        {
          mode: "immediate",
          model: "Article",
          id: updatedArticle.id,
        },
      ]);

      return {
        success: true,
        message: `Article status updated to ${status} successfully.`,
        payload: updatedArticle,
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error updating article status:", error);
      return {
        success: false,
        message: "Failed to update article status. Please try again later.",
        logged: true,
      };
    }
  });