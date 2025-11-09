import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";

export type ActivityType =
  | "user_registered"
  | "article_published"
  | "article_pending_review"
  | "announcement_created"
  | "event_created"
  | "event_featured";

export type Activity = {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  timestamp: Date;
  user?: {
    name: string;
    email: string;
  };
};

export const getRecentActivity = actionClient
  .use(authorize("ADMIN"))
  .action(async () => {
    try {
      const activities = await fetchRecentActivityWithCaching();

      return {
        success: true,
        message: "Recent activity retrieved successfully.",
        payload: activities,
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching recent activity:", error);
      return {
        success: false,
        message: "Failed to retrieve recent activity. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchRecentActivityWithCaching(): Promise<Activity[]> {
  "use cache";

  // Enroll to caching for all models
  enrollToCaching({ model: "User" });
  enrollToCaching({ model: "Article" });
  enrollToCaching({ model: "Announcement" });
  enrollToCaching({ model: "Event" });

  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  // Fetch recent activities from all models
  const [
    recentUsers,
    recentArticles,
    recentAnnouncements,
    recentEvents,
  ] = await Promise.all([
    // Recent user registrations
    prisma.user.findMany({
      where: { createdAt: { gte: sevenDaysAgo } },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),

    // Recent articles (published and pending)
    prisma.article.findMany({
      where: { createdAt: { gte: sevenDaysAgo } },
      select: {
        id: true,
        title: true,
        status: true,
        createdAt: true,
        author: {
          select: {
            name: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),

    // Recent announcements
    prisma.announcement.findMany({
      where: { createdAt: { gte: sevenDaysAgo } },
      select: {
        id: true,
        title: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),

    // Recent events
    prisma.event.findMany({
      where: { createdAt: { gte: sevenDaysAgo } },
      select: {
        id: true,
        name: true,
        isFeatured: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  // Combine and sort all activities
  const activities: Activity[] = [];

  // Add user registrations
  recentUsers.forEach((user) => {
    activities.push({
      id: `user-${user.id}`,
      type: "user_registered",
      title: "New User Registration",
      description: `${user.name} joined the platform`,
      timestamp: user.createdAt,
      user: {
        name: user.name,
        email: user.email,
      },
    });
  });

  // Add articles
  recentArticles.forEach((article) => {
    const type: ActivityType =
      article.status === "PUBLISHED"
        ? "article_published"
        : "article_pending_review";

    activities.push({
      id: `article-${article.id}`,
      type,
      title:
        article.status === "PUBLISHED"
          ? "Article Published"
          : "Article Submitted",
      description: `"${article.title}" ${
        article.status === "PUBLISHED" ? "was published" : "is pending review"
      }`,
      timestamp: article.createdAt,
      user: article.author,
    });
  });

  // Add announcements
  recentAnnouncements.forEach((announcement) => {
    activities.push({
      id: `announcement-${announcement.id}`,
      type: "announcement_created",
      title: "New Announcement",
      description: `"${announcement.title}" was posted`,
      timestamp: announcement.createdAt,
    });
  });

  // Add events
  recentEvents.forEach((event) => {
    activities.push({
      id: `event-${event.id}`,
      type: event.isFeatured ? "event_featured" : "event_created",
      title: event.isFeatured ? "Event Featured" : "New Event",
      description: `"${event.name}" ${
        event.isFeatured ? "was featured" : "was created"
      }`,
      timestamp: event.createdAt,
    });
  });

  // Sort by timestamp (most recent first) and take top 10
  return activities
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, 10);
}