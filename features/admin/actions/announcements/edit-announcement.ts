"use server";

import { prisma } from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { purgeCache } from "@/services/caching/utils";
import { editAnnouncementSchema } from "../../schemas/announcement";
import {
  logActivity,
  ActivityMessages,
} from "@/services/logging/activity-logger";

export const editAnnouncementAction = actionClient
  .inputSchema(editAnnouncementSchema)
  .use(authorize("ADMIN"))
  .action(async ({ parsedInput: { id, title, content }, ctx }) => {
    try {
      // Check if announcement exists
      const existingAnnouncement = await prisma.announcement.findUnique({
        where: { id },
      });

      if (!existingAnnouncement) {
        return {
          success: false,
          message: "Announcement not found",
          logged: true,
        };
      }

      const announcement = await prisma.announcement.update({
        where: { id },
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
          ...ActivityMessages.announcementUpdated(
            currentUser.name,
            title,
            {
              title: existingAnnouncement.title,
              content: existingAnnouncement.content,
              updatedAt: existingAnnouncement.updatedAt,
            },
            { title, content, updatedAt: announcement.updatedAt }
          ),
        });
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
        message: "Announcement updated successfully",
        payload: announcement,
        pagination: false,
        logged: true,
      };
    } catch {
      return {
        success: false,
        message: "Failed to update announcement",
        logged: true,
      };
    }
  });
