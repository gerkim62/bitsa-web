"use server";

import { actionClient } from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { unlikeArticleSchema } from "../schemas/engagement";
import { prisma } from "@/lib/prisma";
import { purgeCache } from "@/services/caching/utils";

export const unlikeArticleAction = actionClient
  .use(authenticate)
  .inputSchema(unlikeArticleSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { articleId } = parsedInput;
    const { session } = ctx;

    try {
      // Delete the like if it exists
      const deletedLike = await prisma.articleLike.deleteMany({
        where: {
          articleId,
          likerId: session.user.id,
        },
      });

      if (deletedLike.count === 0) {
        return {
          success: false,
          message: "You haven't liked this article.",
          logged: true,
        };
      }

      // Purge cache for Article model since engagement changed
      await purgeCache({ model: "Article", mode: "immediate" });

      return {
        success: true,
        message: "Article unliked successfully.",
        payload: null,
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error unliking article:", error);
      return {
        success: false,
        message: "Failed to unlike article. Please try again.",
        logged: true,
      };
    }
  });