"use server";

import { prisma } from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { deleteEventImageSchema } from "../../schemas/image-admin";
import { purgeCache } from "@/services/caching/utils";
import {
  logActivity,
  ActivityMessages,
} from "@/services/logging/activity-logger";

export const deleteEventImageAction = actionClient
  .use(authorize("ADMIN"))
  .inputSchema(deleteEventImageSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { imageId } = parsedInput;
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
      // Get the image record first to verify it exists and get file key for cleanup
      const image = await prisma.file.findUnique({
        where: { id: imageId },
        select: {
          id: true,
          key: true,
          name: true,
          eventId: true,
          event: {
            select: {
              name: true,
            },
          },
        },
      });

      if (!image || !image.event) {
        return {
          success: false,
          message: "Image not found or not associated with an event",
          logged: true,
        };
      }

      // Note: UploadThing files are kept in storage for backup purposes
      // Only removing the database record

      // Delete from database
      await prisma.file.delete({
        where: { id: imageId },
      });

      // Log the activity
      logActivity({
        actorId: session.user.id,
        ...ActivityMessages.eventImageDeleted({
          eventName: image.event.name,
          imageName: image.name,
          data: {
            imageId,
            eventId: image.eventId,
            fileKey: image.key,
          },
        }),
      });

      // Purge cache for File model (immediate mode since admin page uses the data)
      const cachePurgeItems: { model: "File" | "Event"; id?: number; mode: "immediate" }[] = [
        { model: "File", mode: "immediate" }
      ];
      if (image.eventId) {
        cachePurgeItems.push({ model: "Event", id: image.eventId, mode: "immediate" });
      }
      purgeCache(cachePurgeItems);

      return {
        success: true,
        message: `Successfully deleted image "${image.name}" from event "${image.event.name}"`,
        payload: {
          deletedImageId: imageId,
          eventId: image.eventId,
        },
        pagination: false,
        logged: true,
      };
    } catch (error) {
      console.error("Error deleting event image:", error);
      return {
        success: false,
        message: "Failed to delete image. Please try again.",
        logged: true,
      };
    }
  });