import "server-only";

import { prisma } from "@/lib/prisma";
import actionClient from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { forbidden, notFound } from "next/navigation";
import { z } from "zod";
import { enrollToCaching } from "@/services/caching/utils";

const getArticleAnalyticsSchema = z.object({
  slug: z.string(),
});

export const getArticleAnalytics = actionClient
  .inputSchema(getArticleAnalyticsSchema)
  .use(authenticate)
  .action(async ({ parsedInput, ctx }) => {
    const { slug } = parsedInput;
    const { session } = ctx;

    const analytics = await fetchArticleAnalyticsWithCaching(slug, session);

    return {
      success: true,
      message: "Analytics data retrieved successfully",
      payload: analytics,
      pagination: false,
      logged: false,
    };
  });

async function fetchArticleAnalyticsWithCaching(slug: string, session: { user: { id: string; role: string } }) {
  "use cache";

  // Enroll to caching for better performance
  enrollToCaching({ model: "Article" });
  enrollToCaching({ model: "ArticleView" });
  enrollToCaching({ model: "ArticleLike" });
  enrollToCaching({ model: "ArticleComment" });

  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  // Fetch the article with basic info and author
  const article = await prisma.article.findFirst({
    where: {
      slug,
    },
    select: {
      id: true,
      title: true,
      slug: true,
      createdAt: true,
      authorId: true,
      author: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  if (!article) {
    notFound();
  }

  // Check if user is admin or the author
  const isAdmin = session.user.role === "ADMIN";
  const isAuthor = session.user.id === article.authorId;

  if (!isAdmin && !isAuthor) {
    forbidden();
  }

  // Fetch all analytics data in parallel with a single query per type
  const [totalViews, totalLikes, totalComments, recentViews, recentLikes, recentComments, latestViews, latestLikes, latestComments] = await Promise.all([
    prisma.articleView.count({
      where: { articleId: article.id },
    }),
    prisma.articleLike.count({
      where: { articleId: article.id },
    }),
    prisma.articleComment.count({
      where: { articleId: article.id },
    }),
    prisma.articleView.count({
      where: {
        articleId: article.id,
        viewedAt: { gte: sevenDaysAgo },
      },
    }),
    prisma.articleLike.count({
      where: {
        articleId: article.id,
        likedAt: { gte: sevenDaysAgo },
      },
    }),
    prisma.articleComment.count({
      where: {
        articleId: article.id,
        commentedAt: { gte: sevenDaysAgo },
      },
    }),
    prisma.articleView.findMany({
      where: { articleId: article.id },
      select: {
        viewer: {
          select: {
            name: true,
            email: true,
          },
        },
        viewedAt: true,
      },
      orderBy: { viewedAt: "desc" },
      take: 10,
    }),
    prisma.articleLike.findMany({
      where: { articleId: article.id },
      select: {
        liker: {
          select: {
            name: true,
            email: true,
          },
        },
        likedAt: true,
      },
      orderBy: { likedAt: "desc" },
      take: 10,
    }),
    prisma.articleComment.findMany({
      where: { articleId: article.id },
      select: {
        commenter: {
          select: {
            name: true,
            email: true,
          },
        },
        content: true,
        commentedAt: true,
      },
      orderBy: { commentedAt: "desc" },
      take: 10,
    }),
  ]);

  return {
    article: {
      id: article.id,
      title: article.title,
      slug: article.slug,
      createdAt: article.createdAt,
      author: article.author,
      _count: {
        views: totalViews,
        likes: totalLikes,
        comments: totalComments,
      },
      views: latestViews,
      likes: latestLikes,
      comments: latestComments,
    },
    recentActivity: {
      views: recentViews,
      likes: recentLikes,
      comments: recentComments,
      period: "7 days",
    },
  };
}