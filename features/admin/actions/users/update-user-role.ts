"use server";
import { prisma } from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { UpdateUserRoleSchema } from "../../schemas/users";
import { purgeCache } from "@/services/caching/utils";

export const updateUserRole = actionClient
  .inputSchema(UpdateUserRoleSchema)
  .use(authorize("ADMIN"))
  .action(async ({ parsedInput: { userId, role } }) => {
    try {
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

      // Purge cache for users
      purgeCache([
        {
          mode: "immediate",
          model: "User",
          id: updatedUser.id,
        },
      ]);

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