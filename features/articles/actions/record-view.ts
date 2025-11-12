"use server";

import { actionClient } from "@/lib/safe-action";
import { recordViewSchema } from "../schemas/engagement";
import { prisma } from "@/lib/prisma";
import { purgeCache } from "@/services/caching/utils";

export const recordViewAction = actionClient
  .inputSchema(recordViewSchema)
  .action(async ({ parsedInput }) => {
    const { articleId, slug } = parsedInput;

    try {
      // Check if article exists and is published
      const article = await prisma.article.findFirst({
        where: {
          id: articleId,
          slug,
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

      // Record the view (viewerId will be null for anonymous users)
      await prisma.articleView.create({
        data: {
          articleId,
          viewerId: null, // Anonymous view
        },
      });

      // Purge cache for Article model since engagement changed
      await purgeCache({ model: "Article", mode: "swr" });

      return {
        success: true,
        message: "View recorded successfully.",
        payload: null,
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error recording view:", error);
      return {
        success: false,
        message: "Failed to record view.",
        logged: true,
      };
    }
  });