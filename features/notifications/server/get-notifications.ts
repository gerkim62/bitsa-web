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

    const [notifications, total] = await Promise.all([
      prisma.notification.findMany({
        where: {
          recipientId: ctx.session.user.id,
        },
        include: {
          link: true,
        },
        orderBy: {
          createdAt: "desc",
        },
        take: limit,
        skip: offset,
      }),
      prisma.notification.count({
        where: {
          recipientId: ctx.session.user.id,
        },
      }),
    ]);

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