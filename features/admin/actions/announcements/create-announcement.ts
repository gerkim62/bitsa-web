"use server";

import { prisma } from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { purgeCache } from "@/services/caching/utils";
import { createAnnouncementSchema } from "../../schemas/announcement";

export const createAnnouncementAction = actionClient
  .inputSchema(createAnnouncementSchema)
  .use(authorize("ADMIN"))
  .action(async ({ parsedInput: { title, content } }) => {
    try {
      const announcement = await prisma.announcement.create({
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
