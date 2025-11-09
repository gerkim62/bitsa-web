"use server";

import actionClient from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { purgeCache } from "@/services/caching/utils";
import z from "zod";
import { prisma } from "@/lib/prisma";
import { logActivity, ActivityMessages } from "@/services/logging/activity-logger";

const deleteAnnouncement = actionClient
  .inputSchema(
    z.object({
      id: z.number(),
    })
  )
  .use(authorize("ADMIN", { showForbiddenPage: false }))
  .action(async ({ parsedInput: { id }, ctx }) => {
    // Delete the announcement
   const announcement = await prisma.announcement.delete({
      where: { id },
    });

    // Log the activity
    const currentUser = await prisma.user.findUnique({
      where: { id: ctx.session.user.id },
      select: { name: true },
    });

    if (currentUser) {
      logActivity({
        actorId: ctx.session.user.id,
        ...ActivityMessages.announcementDeleted(
          currentUser.name,
          announcement.title,
          {
            id: announcement.id,
            title: announcement.title,
            content: announcement.content,
            createdAt: announcement.createdAt,
            updatedAt: announcement.updatedAt,
          }
        ),
      });
    }

    // Revalidate cache
    purgeCache([
      {
        mode: "immediate",
        model: "Announcement",
        id,
      },
    ]);
    return {
      success: true,
      message: "Announcement deleted successfully",
      logged: true,
      pagination: false,
      payload: announcement,
    };
  });

export default deleteAnnouncement;
