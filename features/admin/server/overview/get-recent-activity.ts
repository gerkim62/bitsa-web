import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";

export type ActivityLog = {
  id: number;
  actorId: string;
  summary: string;
  verbose: string;
  createdAt: Date;
  updatedAt: Date;
  actor: {
    id: string;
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

async function fetchRecentActivityWithCaching(): Promise<ActivityLog[]> {
  "use cache";

  // Enroll to caching for ActivityLog and User models
  enrollToCaching({ model: "ActivityLog" });
  enrollToCaching({ model: "User" });

  // Fetch most recent activity logs
  const activities = await prisma.activityLog.findMany({
    select: {
      id: true,
      actorId: true,
      summary: true,
      verbose: true,
      createdAt: true,
      updatedAt: true,
      actor: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
    take: 3,
  });

  return activities;
}