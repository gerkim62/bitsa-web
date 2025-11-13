"use server";

import { prisma } from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { purgeCache } from "@/services/caching/utils";
import { createAnnouncementSchema } from "../../schemas/announcement";
import {
  logActivity,
  ActivityMessages,
} from "@/services/logging/activity-logger";
import { createNewAnnouncementNotification } from "@/features/notifications/server/new-announcement";

export const createAnnouncementAction = actionClient
  .inputSchema(createAnnouncementSchema)
  .use(authorize("ADMIN"))
  .action(async ({ parsedInput: { title, content }, ctx }) => {
    try {
      const announcement = await prisma.announcement.create({
        data: {
          title,
          content,
        },
      });

      // Log the activity
      const currentUser = await prisma.user.findUnique({
        where: { id: ctx.session.user.id },
        select: { name: true },
      });

      if (currentUser) {
        logActivity({
          actorId: ctx.session.user.id,
          ...ActivityMessages.announcementCreated({
            title,
            data: {
              title,
              content,
              createdAt: announcement.createdAt,
            },
          }),
        });
      }

      // Create notifications for all users
      try {
        await createNewAnnouncementNotification({
          announcementTitle: title,
        });
      } catch (error) {
        console.error("Failed to create announcement notifications:", error);
        // Don't fail the announcement creation if notifications fail
      }

      // Revalidate cache
      purgeCache([
        {
          mode: "immediate",
          model: "Announcement",
          id: announcement.id,
        },
      ]);

      return {
        success: true,
        message: "Announcement created successfully",
        payload: announcement,
        pagination: false,
        logged: true,
      };
    } catch {
      return {
        success: false,
        message: "Failed to create announcement",
        logged: true,
      };
    }
  });
