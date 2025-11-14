import { actionClient } from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { PaginationInputSchema } from "@/shared/pagination/schema";
import { createPaginationMeta } from "@/shared/pagination/utils";
import { prisma } from "@/lib/prisma";

const authenticatedAction = actionClient.use(authenticate);

export const getNotifications = authenticatedAction
  .inputSchema(PaginationInputSchema.optional())
  .action(async ({ parsedInput, ctx }) => {
    const { page = 1, limit = 10, offset = 0 } = parsedInput || {};

    // Use transaction to update notifications to viewed and fetch them
    const [notifications, total] = await prisma.$transaction(async (tx) => {
      // First, get the IDs of notifications that will be fetched
      const notificationIds = await tx.notification.findMany({
        where: { recipientId: ctx.session.user.id },
        select: { id: true },
        orderBy: { createdAt: "desc" },
        take: limit,
        skip: offset,
      });

      const ids = notificationIds.map(n => n.id);

      // Update all these notifications to viewed: true
      if (ids.length > 0) {
        await tx.notification.updateMany({
          where: { id: { in: ids } },
          data: { viewed: true }
        });
      }

      // Now fetch the full notification data (now with viewed: true)
      const notifications = await tx.notification.findMany({
        where: { recipientId: ctx.session.user.id },
        include: { link: true },
        orderBy: { createdAt: "desc" },
        take: limit,
        skip: offset,
      });

      // Get total count
      const total = await tx.notification.count({
        where: { recipientId: ctx.session.user.id },
      });

      return [notifications, total];
    });

    const meta = createPaginationMeta({ page, limit, total });

    return {
      success: true,
      message: "Notifications fetched successfully",
      payload: {
        data: notifications,
        meta,
      },
      pagination: meta,
      logged: true,
    };
  });