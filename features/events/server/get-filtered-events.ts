import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import {
  eventFiltersSchema,
  type EventFilters,
} from "../schemas/event-filters";
import { createPaginationMeta } from "@/shared/pagination/utils";
import actionClient from "@/lib/safe-action";

export const getFilteredEvents = actionClient
  .inputSchema(eventFiltersSchema)
  .action(async ({ parsedInput: filters }) => {
    try {
      const { events, meta } = await fetchFilteredEventsWithCaching(filters);

      return {
        success: true,
        message: "Events retrieved successfully.",
        payload: events,
        pagination: meta,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching filtered events:", error);
      return {
        success: false,
        message: "Failed to retrieve events. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchFilteredEventsWithCaching(filters: EventFilters) {
  "use cache";

  const { q, page, limit, type } = filters;

  // Calculate offset
  const offset = (page - 1) * limit;

  // Build where clause
  const where = {
    AND: [
      // Search filter
      q
        ? {
            OR: [
              { name: { contains: q, mode: "insensitive" as const } },
              {
                description: { contains: q, mode: "insensitive" as const },
              },
            ],
          }
        : {},
      // Type filter
      type === "upcoming"
        ? { date: { gte: new Date() } }
        : type === "past"
        ? { date: { lt: new Date() } }
        : {},
    ],
  };

  // Enroll to caching for Event model
  enrollToCaching([
    { model: "Event" },
    {
      model: "File",
    },
  ]);

  // Fetch events with pagination
  const [events, total] = await Promise.all([
    prisma.event.findMany({
      where,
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
      orderBy: type === "upcoming" ? { date: "asc" } : { date: "desc" },
      skip: offset,
      take: limit,
    }),
    prisma.event.count({ where }),
  ]);

  const meta = createPaginationMeta({ page, limit, total });

  return {
    events,
    meta,
  };
}
