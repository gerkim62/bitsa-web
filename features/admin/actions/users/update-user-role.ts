"use server";

import { z } from "zod";
import { actionClient } from "@/lib/safe-action";
import { prisma } from "@/lib/prisma";
import { revalidateTag } from "next/cache";

const updateUserRoleSchema = z.object({
    userId: z.string(),
    role: z.enum(["ADMIN", "REGULAR"]),
});

export const updateUserRoleAction = actionClient
    .inputSchema(updateUserRoleSchema)
    .action(async ({ parsedInput: { userId, role } }) => {
        // Check if user exists
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { id: true, role: true },
        });

        if (!user) {
            return {
                success: false,
                message: "User not found",
                logged: true,
            };
        }

        // Prevent demoting the last admin
        if (user.role === "ADMIN" && role === "REGULAR") {
            const adminCount = await prisma.user.count({
                where: { role: "ADMIN" },
            });

            if (adminCount <= 1) {
                return {
                    success: false,
                    message: "Cannot demote the last administrator",
                    logged: true,
                };
            }
        }

        // Update the user role
        await prisma.user.update({
            where: { id: userId },
            data: { role },
        });

        // Revalidate cache
        revalidateTag("users", "collection");

        return {
            success: true,
            message: `User role updated to ${role.toLowerCase()}`,
            payload: { userId, role },
            pagination: false,
            logged: true,
        };
    });