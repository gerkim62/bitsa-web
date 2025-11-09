import actionClient from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { PaginationInputSchema } from "@/shared/pagination/schema";
import { prisma } from "@/lib/prisma";
import { createPaginationMeta } from "@/shared/pagination/utils";

const getAnnouncements = actionClient
  .inputSchema(PaginationInputSchema)
  .use(authorize("ADMIN", { showForbiddenPage: true }))
  .action(async ({ parsedInput: { page, limit, offset } }) => {
    const announcementsPromise =  prisma.announcement.findMany({
      orderBy: { createdAt: "desc" },
      take: limit,
      skip: offset,
    });
    const totalCountPromise =  prisma.announcement.count();

    const [announcements, totalCount] = await Promise.all([
      announcementsPromise,
      totalCountPromise,
    ]);

    return {
      success: true,
      logged: false,
      message: "Announcements retrieved successfully",
      payload: announcements,
      pagination: createPaginationMeta({
        total: totalCount,
        page,
        limit,
      }),
    };
  });

export default getAnnouncements;
