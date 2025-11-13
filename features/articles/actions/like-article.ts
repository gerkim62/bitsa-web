"use server";

import { actionClient } from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { likeArticleSchema } from "../schemas/engagement";
import { prisma } from "@/lib/prisma";
import { purgeCache } from "@/services/caching/utils";
import { createLikeNotification } from "@/features/notifications/server/like";

export const likeArticleAction = actionClient
  .use(authenticate)
  .inputSchema(likeArticleSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { articleId } = parsedInput;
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

      // Check if user already liked this article
      const existingLike = await prisma.articleLike.findUnique({
        where: {
          articleId_likerId: {
            articleId,
            likerId: session.user.id,
          },
        },
      });

      if (existingLike) {
        return {
          success: false,
          message: "You have already liked this article.",
          logged: true,
        };
      }

      // Create the like
      await prisma.articleLike.create({
        data: {
          articleId,
          likerId: session.user.id,
        },
      });

      // Purge cache for Article model since engagement changed
      await purgeCache({ model: "Article", mode: "immediate" });

      // Create notification for the article author (if liker is not the author)
      if (article.authorId !== session.user.id) {
        try {
          await createLikeNotification({
            articleId,
            articleTitle: article.title,
            articleSlug: article.slug,
            likerId: session.user.id,
            likerName: session.user.name,
            authorId: article.authorId,
          });
        } catch (error) {
          console.error("Failed to create like notification:", error);
          // Don't fail the action if notification fails
        }
      }

      return {
        success: true,
        message: "Article liked successfully.",
        payload: null,
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error liking article:", error);
      return {
        success: false,
        message: "Failed to like article. Please try again.",
        logged: true,
      };
    }
  });