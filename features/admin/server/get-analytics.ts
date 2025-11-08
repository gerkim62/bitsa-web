import "server-only";

import { prisma } from "@/lib/prisma";

export type AnalyticsData = {
    totalUsers: number;
    totalArticles: number;
    publishedArticles: number;
    pendingArticles: number;
    totalEvents: number;
    featuredEvents: number;
    totalAnnouncements: number;
    leadershipMembers: number;
};

export async function getAnalyticsData(): Promise<AnalyticsData> {
    const [
        totalUsers,
        totalArticles,
        publishedArticles,
        pendingArticles,
        totalEvents,
        featuredEvents,
        totalAnnouncements,
        leadershipMembers,
    ] = await Promise.all([
        prisma.user.count(),
        prisma.article.count(),
        prisma.article.count({ where: { status: "PUBLISHED" } }),
        prisma.article.count({ where: { status: "PENDING_REVIEW" } }),
        prisma.event.count(),
        prisma.event.count({ where: { isFeatured: true } }),
        prisma.announcement.count(),
        prisma.leadership.count(),
    ]);

    return {
        totalUsers,
        totalArticles,
        publishedArticles,
        pendingArticles,
        totalEvents,
        featuredEvents,
        totalAnnouncements,
        leadershipMembers,
    };
}