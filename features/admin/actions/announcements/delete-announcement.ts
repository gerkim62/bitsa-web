"use server";

import actionClient from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { purgeCache } from "@/services/caching/utils";
import z from "zod";
import { prisma } from "@/lib/prisma";

const deleteAnnouncement = actionClient
  .inputSchema(
    z.object({
      id: z.number(),
    })
  )
  .use(authorize("ADMIN", { showForbiddenPage: false }))
  .action(async ({ parsedInput: { id } }) => {
    // Delete the announcement
    const announcement = await prisma.announcement.delete({
      where: { id },
    });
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
