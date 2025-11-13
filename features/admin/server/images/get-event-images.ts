import "server-only";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import { createPaginationMeta } from "@/shared/pagination/utils";
import actionClient from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";

const getEventImagesSchema = z.object({
  eventId: z.number().int().positive(),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
});

export const getEventImages = actionClient
  .use(authorize("ADMIN"))
  .inputSchema(getEventImagesSchema)
  .action(async ({ parsedInput: { eventId, page, limit }, ctx }) => {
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
      const { images, meta } = await fetchEventImagesWithCaching(
        eventId,
        page,
        limit
      );

      return {
        success: true,
        message: "Event images retrieved successfully.",
        payload: images,
        pagination: meta,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching event images:", error);
      return {
        success: false,
        message: "Failed to retrieve event images. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchEventImagesWithCaching(eventId: number, page: number, limit: number) {
  "use cache";

  // Calculate offset
  const offset = (page - 1) * limit;

  // Enroll to caching for File model (images are stored as File records)
  enrollToCaching({ model: "File" });

  // Fetch images for the event with pagination
  const [images, total] = await Promise.all([
    prisma.file.findMany({
      where: {
        eventId: eventId,
      },
      orderBy: {
        createdAt: "desc", // Most recent first
      },
      skip: offset,
      take: limit,
    }),
    prisma.file.count({
      where: {
        eventId: eventId,
      },
    }),
  ]);

  const meta = createPaginationMeta({ page, limit, total });

  return {
    images,
    meta,
  };
}
