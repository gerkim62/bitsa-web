import "server-only";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import actionClient from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";

const getEventsForImageSelectionSchema = z.object({
  search: z.string().optional(),
});

export const getEventsForImageSelection = actionClient
  .inputSchema(getEventsForImageSelectionSchema)
  .use(authorize("ADMIN"))
  .action(async ({ parsedInput: { search } }) => {

    try {
      const events = await fetchEventsForImageSelectionWithCaching(search);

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

async function fetchEventsForImageSelectionWithCaching(search?: string) {
  "use cache";

  // Enroll to caching for Event model
  enrollToCaching({ model: "Event" });

  // Fetch events with optional search filter
  const events = await prisma.event.findMany({
    where: search ? {
      name: {
        contains: search,
        mode: "insensitive",
      },
    } : undefined,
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
