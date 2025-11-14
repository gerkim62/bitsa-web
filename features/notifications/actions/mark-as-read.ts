"use server";

import { actionClient } from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const authenticatedAction = actionClient.use(authenticate);

const MarkAsReadSchema = z.object({
  notificationId: z.number(),
});

export const markNotificationAsRead = authenticatedAction
  .inputSchema(MarkAsReadSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { notificationId } = parsedInput;

    // First verify the notification belongs to the current user
    const notification = await prisma.notification.findFirst({
      where: {
        id: notificationId,
        recipientId: ctx.session.user.id,
      },
    });

    if (!notification) {
      return {
        success: false,
        message: "Notification not found or access denied",
        payload: null,
        pagination: false,
        logged: true,
      };
    }

    // Mark as read
    await prisma.notification.update({
      where: {
        id: notificationId,
      },
      data: {
        isRead: true,
      },
    });

    return {
      success: true,
      message: "Notification marked as read",
      payload: null,
      pagination: false,
      logged: true,
    };
  });