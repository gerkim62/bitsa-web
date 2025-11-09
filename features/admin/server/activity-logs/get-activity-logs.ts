import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { createPaginationMeta } from "@/shared/pagination/utils";
import { GetActivityLogsSchema } from "../../schemas/activity-log";

export const getActivityLogs = actionClient
  .inputSchema(GetActivityLogsSchema)
  .use(authorize("ADMIN"))
  .action(async ({ parsedInput: { page, limit, offset, dateFrom, dateTo, actorId, summary } }) => {
    try {
      const { activityLogs, totalCount } = await fetchActivityLogsWithCaching({
        limit,
        offset,
        dateFrom,
        dateTo,
        actorId,
        summary,
      });

      return {
        success: true,
        message: "Activity logs retrieved successfully.",
        payload: activityLogs,
        pagination: createPaginationMeta({
          total: totalCount,
          page,
          limit,
        }),
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching activity logs:", error);
      return {
        success: false,
        message: "Failed to retrieve activity logs. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchActivityLogsWithCaching({
  limit,
  offset,
  dateFrom,
  dateTo,
  actorId,
  summary,
}: {
  limit: number;
  offset: number;
  dateFrom?: string;
  dateTo?: string;
  actorId?: string;
  summary?: string;
}) {
  "use cache";

  // Enroll to caching for ActivityLog model
  enrollToCaching({ model: "ActivityLog" });

  const where: Record<string, unknown> = {};

  if (dateFrom || dateTo) {
    const createdAtFilter: Record<string, Date> = {};
    if (dateFrom) {
      createdAtFilter.gte = new Date(dateFrom);
    }
    if (dateTo) {
      createdAtFilter.lte = new Date(dateTo);
    }
    where.createdAt = createdAtFilter;
  }

  if (actorId) {
    where.actorId = actorId;
  }

  if (summary) {
    where.summary = {
      contains: summary,
      mode: "insensitive" as const,
    };
  }

  const activityLogsPromise = prisma.activityLog.findMany({
    where,
    include: {
      actor: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
    take: limit,
    skip: offset,
  });

  const totalCountPromise = prisma.activityLog.count({ where });

  const [activityLogs, totalCount] = await Promise.all([
    activityLogsPromise,
    totalCountPromise,
  ]);

  return { activityLogs, totalCount };
}