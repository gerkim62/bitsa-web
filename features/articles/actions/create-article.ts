"use server";

import { actionClient } from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { createArticleSchema } from "../schemas/article";
import { prisma } from "@/lib/prisma";

const OUR_EPOCH = 1762605336987; //to make slugs shorter

export const createArticleAction = actionClient
  .use(authenticate)
  .schema(createArticleSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { title, body, tags } = parsedInput;
    const { session } = ctx;

    // Generate slug from title
    const slug =
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") +
      "-" +
      (Date.now() - OUR_EPOCH).toString(36);

    try {
      const article = await prisma.article.create({
        data: {
          title,
          body,
          tags,
          slug,
          authorId: session.user.id,
          status: "PENDING_REVIEW",
        },
      });

      // Revalidate cache for articles
      // revalidateTag('articles');

      return {
        success: true,
        message: "Article submitted successfully and is pending review.",
        payload: {
          id: article.id,
          slug: article.slug,
        },
        pagination: false,
        logged: true,
      };
    } catch (error) {
      console.error("Error creating article:", error);
      return {
        success: false,
        message: "Failed to create article. Please try again.",
        logged: true,
      };
    }
  });