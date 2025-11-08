import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import actionClient from "@/lib/safe-action";
import { z } from "zod";

const GetAnnouncementsInputSchema = z.object({});

export const getAnnouncements = actionClient
  .inputSchema(GetAnnouncementsInputSchema)
  .action(async () => {
    try {
      const announcements = await fetchAnnouncementsWithCaching();

      return {
        success: true,
        message: "Announcements retrieved successfully.",
        payload: announcements,
        pagination: false,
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

async function fetchAnnouncementsWithCaching() {
  "use cache";

  // Enroll announcements model to caching so cache tags are generated for this fetch
  enrollToCaching({ model: "Announcement" });

  const announcements = await prisma.announcement.findMany({
    orderBy: { createdAt: "desc" },
  });

  return announcements;
}
