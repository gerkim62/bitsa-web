"use server";
import { prisma } from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { UpdateUserRoleSchema } from "../../schemas/users";
import { purgeCache } from "@/services/caching/utils";
import {
  logActivity,
  ActivityMessages,
} from "@/services/logging/activity-logger";
import { createRoleChangeNotification } from "@/features/notifications/server/role-change";

export const updateUserRole = actionClient
  .inputSchema(UpdateUserRoleSchema)
  .use(authorize("ADMIN"))
  .action(async ({ parsedInput: { userId, role }, ctx }) => {
    try {
      // prevent allowing self role change
      if (ctx.session.user.id === userId) {
        return {
          success: false,
          message: "Disallowed: You cannot change your own role.",
          logged: false,
        };
      }

      // Prevent removing the last admin
      if (role === "REGULAR") {
        const adminCount = await prisma.user.count({
          where: { role: "ADMIN" },
        });

        if (adminCount <= 1) {
          return {
            success: false,
            message: "Cannot remove the last admin user.",
            logged: false,
          };
        }
      }

      // Get the current user info before updating for logging
      const targetUserBefore = await prisma.user.findUnique({
        where: { id: userId },
        select: { name: true, email: true, role: true },
      });

      if (!targetUserBefore) {
        return {
          success: false,
          message: "User not found.",
          logged: false,
        };
      }

      // Update the user's role
      const updatedUser = await prisma.user.update({
        where: { id: userId },
        data: { role },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          updatedAt: true,
        },
      });

      // Log the activity
      const currentUser = await prisma.user.findUnique({
        where: { id: ctx.session.user.id },
        select: { name: true },
      });

      if (currentUser) {
        logActivity({
          actorId: ctx.session.user.id,
          ...ActivityMessages.userRoleChanged({
            targetName: targetUserBefore.name,
            targetEmail: targetUserBefore.email,
            before: { role: targetUserBefore.role },
            after: { role: role },
          }),
        });
      }

      // Purge cache for users
      purgeCache([
        {
          mode: "immediate",
          model: "User",
          id: updatedUser.id,
        },
      ]);

      // Create notification for the target user about role change
      try {
        await createRoleChangeNotification({
          targetId: updatedUser.id,
          targetName: updatedUser.name,
          targetEmail: updatedUser.email,
          oldRole: targetUserBefore.role,
          newRole: updatedUser.role,
          changedById: ctx.session.user.id,
          changedByName: currentUser?.name,
        });
      } catch (err) {
        console.error("Failed to create role change notification:", err);
        // Do not fail the operation if notification fails
      }

      return {
        success: true,
        message: `User role updated to ${role} successfully.`,
        payload: updatedUser,
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error updating user role:", error);
      return {
        success: false,
        message: "Failed to update user role. Please try again later.",
        logged: true,
      };
    }
  });