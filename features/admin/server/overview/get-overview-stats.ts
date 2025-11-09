import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";

export const getOverviewStats = actionClient
  .use(authorize("ADMIN"))
  .action(async () => {
    try {
      const stats = await fetchOverviewStatsWithCaching();

      return {
        success: true,
        message: "Overview stats retrieved successfully.",
        payload: stats,
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching overview stats:", error);
      return {
        success: false,
        message: "Failed to retrieve overview stats. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchOverviewStatsWithCaching(): Promise<{
  users: {
    total: number;
    admins: number;
    regular: number;
    verified: number;
    recentRegistrations: number; // last 30 days
  };
  articles: {
    total: number;
    published: number;
    pendingReview: number;
    rejected: number;
  };
  announcements: {
    total: number;
  };
  events: {
    total: number;
    featured: number;
  };
  contacts: {
    total: number;
  };
  leadership: {
    total: number;
  };
}> {
  "use cache";

  // Enroll to caching for all models
  enrollToCaching({ model: "User" });
  enrollToCaching({ model: "Article" });
  enrollToCaching({ model: "Announcement" });
  enrollToCaching({ model: "Event" });
  enrollToCaching({ model: "Contact" });
  enrollToCaching({ model: "Leadership" });

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  // Users stats
  const [
    totalUsers,
    adminUsers,
    regularUsers,
    verifiedUsers,
    recentRegistrations,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { role: "ADMIN" } }),
    prisma.user.count({ where: { role: "REGULAR" } }),
    prisma.user.count({ where: { emailVerified: true } }),
    prisma.user.count({ where: { createdAt: { gte: thirtyDaysAgo } } }),
  ]);

  // Articles stats
  const [
    totalArticles,
    publishedArticles,
    pendingReviewArticles,
    rejectedArticles,
  ] = await Promise.all([
    prisma.article.count(),
    prisma.article.count({ where: { status: "PUBLISHED" } }),
    prisma.article.count({ where: { status: "PENDING_REVIEW" } }),
    prisma.article.count({ where: { status: "REJECTED" } }),
  ]);

  // Other stats
  const [
    totalAnnouncements,
    totalEvents,
    featuredEvents,
    totalContacts,
    totalLeadership,
  ] = await Promise.all([
    prisma.announcement.count(),
    prisma.event.count(),
    prisma.event.count({ where: { isFeatured: true } }),
    prisma.contact.count(),
    prisma.leadership.count(),
  ]);

  return {
    users: {
      total: totalUsers,
      admins: adminUsers,
      regular: regularUsers,
      verified: verifiedUsers,
      recentRegistrations,
    },
    articles: {
      total: totalArticles,
      published: publishedArticles,
      pendingReview: pendingReviewArticles,
      rejected: rejectedArticles,
    },
    announcements: {
      total: totalAnnouncements,
    },
    events: {
      total: totalEvents,
      featured: featuredEvents,
    },
    contacts: {
      total: totalContacts,
    },
    leadership: {
      total: totalLeadership,
    },
  };
}