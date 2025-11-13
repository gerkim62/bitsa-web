import { actionClient } from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { prisma } from "@/lib/prisma";

const authenticatedAction = actionClient.use(authenticate);

export const getNotifications = authenticatedAction.action(async ({ ctx }) => {
    const notifications = await prisma.notification.findMany({
        where: {
            recipientId: ctx.session.user.id,
        },
        include: {
            link: true,
        },
        orderBy: {
            createdAt: "desc",
        },
    });

    return {
        success: true,
        message: "Notifications fetched successfully",
        payload: notifications,
        pagination: false,
        logged: true,
    };
});