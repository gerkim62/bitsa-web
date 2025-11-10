import "server-only";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import { eventFiltersSchema, type EventFilters } from "../schemas/event-filters";
import { createPaginationMeta } from "@/shared/pagination/utils";
import actionClient from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";

export const getEvents = actionClient
  .use(authenticate)
  .inputSchema(eventFiltersSchema.extend({
    sortBy: z.enum(["date", "createdAt", "name"]).default("date"),
    sortOrder: z.enum(["asc", "desc"]).default("asc"),
  }))
  .action(async ({ parsedInput: filters, ctx }) => {
    const { session } = ctx;

    // Check if user is admin
    if (session.user.role !== "ADMIN") {
      return {
        success: false,
        message: "Unauthorized: Admin access required",
        logged: true,
      };
    }

    try {
      const { events, meta } = await fetchEventsWithCaching(filters);

      return {
        success: true,
        message: "Events retrieved successfully.",
        payload: events,
        pagination: meta,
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

async function fetchEventsWithCaching(filters: EventFilters & { sortBy: string; sortOrder: string }) {
  "use cache";

  const { q, page, limit, type, sortBy, sortOrder } = filters;

  // Calculate offset
  const offset = (page - 1) * limit;

  // Build where clause
  const where: {
    AND?: Array<{
      OR?: Array<{
        name?: { contains: string; mode: "insensitive" };
        description?: { contains: string; mode: "insensitive" };
      }>;
      date?: { gte: Date } | { lt: Date };
    }>;
  } = {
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
  enrollToCaching({ model: "Event" });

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
        _count: {
          select: {
            images: true,
          },
        },
      },
      orderBy: {
        [sortBy]: sortOrder,
      },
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