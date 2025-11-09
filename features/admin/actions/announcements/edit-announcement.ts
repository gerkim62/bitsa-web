"use server";

import { prisma } from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { purgeCache } from "@/services/caching/utils";
import { editAnnouncementSchema } from "../../schemas/announcement";

export const editAnnouncementAction = actionClient
  .inputSchema(editAnnouncementSchema)
  .use(authorize("ADMIN"))
  .action(async ({ parsedInput: { id, title, content } }) => {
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
