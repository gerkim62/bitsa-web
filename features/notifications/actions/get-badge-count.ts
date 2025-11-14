"use server";

import { actionClient } from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { prisma } from "@/lib/prisma";

const authenticatedAction = actionClient.use(authenticate);

export const getNotificationBadgeCount = authenticatedAction.action(async ({ ctx }) => {
    const count = await prisma.notification.count({
        where: {
            recipientId: ctx.session.user.id,
            viewed: false,
        },
    });

    return {
        success: true,
        message: "Badge count fetched successfully",
        payload: {
            count,
        },
        pagination: false,
        logged: true,
    };
});