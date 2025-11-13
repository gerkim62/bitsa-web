import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import { createPaginationMeta } from "@/shared/pagination/utils";
import actionClient from "@/lib/safe-action";
import { z } from "zod";

const GetAnnouncementsInputSchema = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(10),
});

export const getAnnouncements = actionClient
  .inputSchema(GetAnnouncementsInputSchema)
  .action(async ({ parsedInput: { page, limit } }) => {
    try {
      const { announcements, total } = await fetchAnnouncementsWithCaching(
        page,
        limit
      );

      const pagination = createPaginationMeta({
        page,
        limit,
        total,
      });

      return {
        success: true,
        message: "Announcements retrieved successfully.",
        payload: announcements,
        pagination,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching announcements:", error);
      return {
        success: false,
        message: "Failed to retrieve announcements. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchAnnouncementsWithCaching(page: number, limit: number) {
  "use cache";

  // Enroll announcements model to caching so cache tags are generated for this fetch
  enrollToCaching({ model: "Announcement" });

  const skip = (page - 1) * limit;

  const [announcements, total] = await Promise.all([
    prisma.announcement.findMany({
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.announcement.count(),
  ]);

  return { announcements, total };
}
