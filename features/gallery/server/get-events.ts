import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import actionClient from "@/lib/safe-action";
import { z } from "zod";
import type { GalleryEvent } from "./get-filtered-events";

const GetEventsInputSchema = z.object({
  q: z.string().optional(),
});

export const getEvents = actionClient
  .inputSchema(GetEventsInputSchema)
  .action(async ({ parsedInput: { q } }) => {
    try {
      const events = await fetchEventsWithCaching(q);

      return {
        success: true,
        message: "Events retrieved successfully.",
        payload: events,
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching events:", error);
      return {
        success: false,
        message: "Failed to retrieve events. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchEventsWithCaching(search?: string): Promise<GalleryEvent[]> {
  "use cache";

  // Enroll events model to caching so cache tags are generated for this fetch
  enrollToCaching({ model: "Event" });

  const where = search
    ? {
        OR: [
          { name: { contains: search, mode: "insensitive" as const } },
          { description: { contains: search, mode: "insensitive" as const } },
        ],
      }
    : {};

  const dbEvents = await prisma.event.findMany({
    where,
    include: {
      images: true,
    },
    orderBy: { date: "desc" },
  });

  // Transform database events to match the app's Event type
  return dbEvents.map((dbEvent) => ({
    id: dbEvent.id,
    title: dbEvent.name, // Map name to title
    date: dbEvent.date,
    attendees: dbEvent.attendeesCount || 0, // Map attendeesCount to attendees
    photos: dbEvent.images.map((image) => image.url), // Map images to photos URLs
  }));
}
