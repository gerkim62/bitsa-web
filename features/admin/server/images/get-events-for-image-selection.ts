import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import actionClient from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";

export const getEventsForImageSelection = actionClient
  .use(authorize("ADMIN"))
  .action(async ({ ctx }) => {

    try {
      const events = await fetchEventsForImageSelectionWithCaching();

      return {
        success: true,
        message: "Events retrieved successfully.",
        payload: events,
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching events for image selection:", error);
      return {
        success: false,
        message: "Failed to retrieve events. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchEventsForImageSelectionWithCaching() {
  "use cache";

  // Enroll to caching for Event model
  enrollToCaching({ model: "Event" });

  // Fetch all events with image counts for selection
  const events = await prisma.event.findMany({
    select: {
      id: true,
      name: true,
      date: true,
      _count: {
        select: {
          images: true,
        },
      },
    },
    orderBy: {
      date: "desc", // Most recent first
    },
  });

  return events;
}
