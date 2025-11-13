"use server";

import { prisma } from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { updateEventSchema } from "@/features/admin/schemas/event";
import { purgeCache } from "@/services/caching/utils";
import {
  logActivity,
  ActivityMessages,
} from "@/services/logging/activity-logger";

export const updateEventAction = actionClient
  .use(authorize("ADMIN"))
  .inputSchema(updateEventSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { id, name, description, date, attendeesCount, isFeatured, bannerImage } = parsedInput;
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
      // Get the current event for logging
      const currentEvent = await prisma.event.findUnique({
        where: { id },
        include: { bannerImage: true },
      });

      if (!currentEvent) {
        return {
          success: false,
          message: "Event not found",
          logged: true,
        };
      }

      // Update the event
      const updatedEvent = await prisma.event.update({
        where: { id },
        data: {
          name,
          description: description || null,
          date: new Date(date),
          attendeesCount: attendeesCount || null,
          isFeatured,
        },
      });

      // Handle banner image update
      if (bannerImage !== undefined) {
        if (bannerImage) {
          // If there's an existing banner, update it or create new one
          if (currentEvent.bannerImage) {
            await prisma.file.update({
              where: { id: currentEvent.bannerImage.id },
              data: {
                name: bannerImage.name,
                sizeBytes: bannerImage.size,
                key: bannerImage.key,
                url: bannerImage.url,
              },
            });
          } else {
            await prisma.file.create({
              data: {
                name: bannerImage.name,
                sizeBytes: bannerImage.size,
                key: bannerImage.key,
                url: bannerImage.url,
                storageProvider: "UPLOADTHING",
                bannerFor: {
                  connect: { id }
                }
              },
            });
          }
        } else if (currentEvent.bannerImage) {
          // Remove banner image
          await prisma.file.delete({
            where: { id: currentEvent.bannerImage.id },
          });
        }
      }

      // Log the activity
      const beforeData = {
        name: currentEvent.name,
        description: currentEvent.description,
        date: currentEvent.date,
        attendeesCount: currentEvent.attendeesCount,
        isFeatured: currentEvent.isFeatured,
        bannerImage: currentEvent.bannerImage?.url || null,
      };

      const afterData = {
        name,
        description: description || null,
        date: new Date(date),
        attendeesCount: attendeesCount || null,
        isFeatured,
        bannerImage: bannerImage?.url || null,
      };

      logActivity({
        actorId: session.user.id,
        ...ActivityMessages.eventUpdated({
          name,
          before: beforeData,
          after: afterData,
        }),
      });

      // Purge cache
      purgeCache([
        { model: "Event", id, mode: "immediate" },
        { model: "Event", mode: "swr" },
      ]);

      return {
        success: true,
        message: "Event updated successfully",
        payload: updatedEvent,
        pagination: false,
        logged: true,
      };
    } catch (error) {
      console.error("Error updating event:", error);
      return {
        success: false,
        message: "Failed to update event",
        logged: true,
      };
    }
  });