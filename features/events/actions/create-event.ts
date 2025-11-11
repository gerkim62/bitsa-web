"use server";

import { prisma } from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { createEventSchema } from "../schemas/event";
import { purgeCache } from "@/services/caching/utils";
import {
  logActivity,
  ActivityMessages,
} from "@/services/logging/activity-logger";

export const createEventAction = actionClient
  .use(authenticate)
  .schema(createEventSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { name, description, date, attendeesCount, isFeatured, bannerImage } = parsedInput;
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
      // Create the event
      const event = await prisma.event.create({
        data: {
          name,
          description: description || null,
          date: new Date(date),
          attendeesCount: attendeesCount === "" ? null : attendeesCount || null,
          isFeatured,
          // bannerImage will be handled separately if provided
        },
      });

      // If bannerImage URL is provided, create the File record
      if (bannerImage && bannerImage.trim() !== "") {
        // Note: In a real implementation, you'd extract key, size, etc. from UploadThing
        // For now, we'll assume the URL contains the necessary info or handle this in upload callback
        await prisma.file.create({
          data: {
            name: `event-banner-${event.id}`,
            sizeBytes: 0, // TODO: Get from upload
            key: bannerImage, // TODO: Extract key from URL
            url: bannerImage,
            storageProvider: "UPLOADTHING",
            bannerFor: {
              connect: { id: event.id }
            }
          },
        });
      }

      // Log the activity
      logActivity({
        actorId: session.user.id,
        ...ActivityMessages.eventCreated({
          name,
          data: {
            name,
            description,
            date,
            attendeesCount,
            isFeatured,
            bannerImage: bannerImage || null,
          },
        }),
      });

      // Purge cache
      purgeCache([
        { model: "Event", mode: "immediate" },
      ]);

      return {
        success: true,
        message: "Event created successfully",
        payload: event,
        pagination: false,
        logged: true,
      };
    } catch (error) {
      console.error("Error creating event:", error);
      return {
        success: false,
        message: "Failed to create event",
        logged: true,
      };
    }
  });