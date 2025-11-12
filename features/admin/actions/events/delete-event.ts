"use server";

import { prisma } from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { deleteEventSchema } from "@/features/admin/schemas/event";
import { purgeCache } from "@/services/caching/utils";
import {
  logActivity,
  ActivityMessages,
} from "@/services/logging/activity-logger";

export const deleteEventAction = actionClient
  .use(authenticate)
  .inputSchema(deleteEventSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { id } = parsedInput;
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
      // Get the event for logging before deletion
      const event = await prisma.event.findUnique({
        where: { id },
        include: { bannerImage: true, images: true },
      });

      if (!event) {
        return {
          success: false,
          message: "Event not found",
          logged: true,
        };
      }

      // Delete associated files first (cascade should handle this, but being explicit)
      if (event.bannerImage) {
        await prisma.file.delete({
          where: { id: event.bannerImage.id },
        });
      }

      // Delete event images
      await Promise.all(
        event.images.map(image =>
          prisma.file.delete({
            where: { id: image.id },
          })
        )
      );

      // Delete the event
      await prisma.event.delete({
        where: { id },
      });

      // Log the activity
      logActivity({
        actorId: session.user.id,
        ...ActivityMessages.eventDeleted({
          name: event.name,
          data: {
            name: event.name,
            description: event.description,
            date: event.date,
            attendeesCount: event.attendeesCount,
            isFeatured: event.isFeatured,
          },
        }),
      });

      // Purge cache
      purgeCache([
        { model: "Event", mode: "immediate" },
      ]);

      return {
        success: true,
        message: "Event deleted successfully",
        payload: null,
        pagination: false,
        logged: true,
      };
    } catch (error) {
      console.error("Error deleting event:", error);
      return {
        success: false,
        message: "Failed to delete event",
        logged: true,
      };
    }
  });