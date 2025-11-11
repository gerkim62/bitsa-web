import "server-only";

import { prisma } from "@/lib/prisma";
import { createPaginationMeta } from "@/shared/pagination/utils";
import { enrollToCaching } from "@/services/caching/utils";
import actionClient from "@/lib/safe-action";
import {
  galleryFiltersSchema,
  type GalleryFilters,
} from "../schemas/gallery-filters";

export const getFilteredEvents = actionClient
  .inputSchema(galleryFiltersSchema)
  .action(async ({ parsedInput: filters }) => {
    try {
      const result = await fetchFilteredEventsWithCaching(filters);

      return {
        success: true,
        message: "Events retrieved successfully.",
        payload: result.events,
        pagination: result.meta,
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

async function fetchFilteredEventsWithCaching(filters: GalleryFilters) {
  "use cache";

  // Enroll Event model to caching system
  enrollToCaching({ model: "Event" });

  const { q, page, limit } = filters;

  const offset = (page - 1) * limit;

  const where = q
    ? {
        OR: [
          { name: { contains: q, mode: "insensitive" as const } },
          { description: { contains: q, mode: "insensitive" as const } },
        ],
      }
    : {};

  // Fetch events and count in parallel
  const [eventsFromDb, total] = await Promise.all([
    prisma.event.findMany({
      where,
      include: {
        images: {
          select: { url: true },
        },
        _count: {
          select: { images: true },
        },
      },
      orderBy: [
        { images: { _count: "desc" } },
        { date: "desc" }
      ],
      skip: offset,
      take: limit,
    }),
    prisma.event.count({ where }),
  ]);

  // Transform to gallery Event shape
  const events = eventsFromDb.map((e) => ({
    id: e.id,
    title: e.name ?? "",
    date: e.date,
    attendees: e.attendeesCount ?? 0,
    photos: (e.images || []).map((img) => img.url),
  }));

  const paginationMeta = createPaginationMeta({
    page,
    limit,
    total,
  });

  return {
    events,
    meta: paginationMeta,
  };
}

export type GalleryEvent = {
  id: number;
  title: string;
  date: Date;
  attendees: number;
  photos: string[];
};
