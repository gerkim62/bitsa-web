"use server";

import { prisma } from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { uploadEventImagesSchema } from "../../schemas/image-admin";
import { purgeCache } from "@/services/caching/utils";
import {
  logActivity,
  ActivityMessages,
} from "@/services/logging/activity-logger";

export const uploadEventImagesAction = actionClient
  .use(authorize("ADMIN"))
  .inputSchema(uploadEventImagesSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { eventId, files } = parsedInput;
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
      // Verify the event exists
      const event = await prisma.event.findUnique({
        where: { id: eventId },
        select: { id: true, name: true },
      });

      if (!event) {
        return {
          success: false,
          message: "Event not found",
          logged: true,
        };
      }

      // Create file records in database
      const fileRecords = await prisma.$transaction(
        files.map(file =>
          prisma.file.create({
            data: {
              name: file.name,
              sizeBytes: file.size,
              key: file.key,
              url: file.url,
              storageProvider: "UPLOADTHING",
              eventId: eventId,
            },
          })
        )
      );

      // Log the activity
      logActivity({
        actorId: session.user.id,
        ...ActivityMessages.eventImagesUploaded({
          eventName: event.name,
          imageCount: files.length,
          data: {
            eventId,
            uploadedFiles: files.map(f => ({ name: f.name, size: f.size })),
          },
        }),
      });

      // Purge cache for File model (immediate mode since admin page uses the data)
      purgeCache([
        { model: "File", mode: "immediate" },
        { model: "Event", id: eventId, mode: "immediate" },
      ]);

      return {
        success: true,
        message: `Successfully uploaded ${files.length} image${files.length > 1 ? 's' : ''} to event "${event.name}"`,
        payload: {
          uploadedImages: fileRecords,
          eventId,
        },
        pagination: false,
        logged: true,
      };
    } catch (error) {
      console.error("Error uploading event images:", error);
      return {
        success: false,
        message: "Failed to upload images. Please try again.",
        logged: true,
      };
    }
  });