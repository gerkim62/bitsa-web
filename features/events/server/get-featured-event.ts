import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import actionClient from "@/lib/safe-action";
import { z } from "zod";

const GetFeaturedEventInputSchema = z.object({});

export const getFeaturedEvent = actionClient
  .inputSchema(GetFeaturedEventInputSchema)
  .action(async () => {
    try {
      const event = await fetchFeaturedEventWithCaching();

      return {
        success: true,
        message: "Featured event retrieved successfully.",
        payload: event,
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching featured event:", error);
      return {
        success: false,
        message: "Failed to retrieve featured event. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchFeaturedEventWithCaching() {
  "use cache";

  // Enroll to caching for Event model
  enrollToCaching({ model: "Event" });

  const event = await prisma.event.findFirst({
    where: {
      isFeatured: true,
      date: {
        gte: new Date(), // Only upcoming featured events
      },
    },
    include: {
      bannerImage: {
        select: {
          id: true,
          url: true,
        },
      },
      images: {
        select: {
          id: true,
          url: true,
        },
      },
    },
    orderBy: { date: "asc" },
  });

  return event;
}