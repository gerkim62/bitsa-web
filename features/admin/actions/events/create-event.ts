"use server";

import { prisma } from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { createEventSchema } from "@/features/admin/schemas/event";
import { purgeCache } from "@/services/caching/utils";
import {
  logActivity,
  ActivityMessages,
} from "@/services/logging/activity-logger";
import { createNewEventNotification } from "@/features/notifications/server/new-event";

export const createEventAction = actionClient
  .use(authorize("ADMIN"))
  .inputSchema(createEventSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { name, description, date, attendeesCount, isFeatured, bannerImage } =
      parsedInput;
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

      // If bannerImage metadata is provided, create the File record
      if (bannerImage) {
        await prisma.file.create({
          data: {
            name: bannerImage.name,
            sizeBytes: bannerImage.size,
            key: bannerImage.key,
            url: bannerImage.url,
            storageProvider: "UPLOADTHING",
            bannerFor: {
              connect: { id: event.id },
            },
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

      // Create notifications for all users
      try {
        await createNewEventNotification({
          eventName: name,
          eventDate: new Date(date),
        });
      } catch (error) {
        console.error("Failed to create event notifications:", error);
        // Don't fail the event creation if notifications fail
      }

      // Purge cache
      purgeCache([{ model: "Event", mode: "immediate" }]);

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