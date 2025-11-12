"use server";

import { actionClient } from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { likeArticleSchema } from "../schemas/engagement";
import { prisma } from "@/lib/prisma";
import { purgeCache } from "@/services/caching/utils";

export const likeArticleAction = actionClient
  .use(authenticate)
  .inputSchema(likeArticleSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { articleId } = parsedInput;
    const { session } = ctx;

    try {
      // Check if article exists and is published
      const article = await prisma.article.findFirst({
        where: {
          id: articleId,
          status: "PUBLISHED",
        },
      });

      if (!article) {
        return {
          success: false,
          message: "Article not found or not published.",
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