import "server-only";

import { prisma } from "@/lib/prisma";
import { z } from "zod";

const getUsersSchema = z.object({
    page: z.number().min(1).default(1),
    limit: z.number().min(1).max(100).default(10),
    search: z.string().optional(),
});

export type GetUsersParams = z.infer<typeof getUsersSchema>;

export type UserWithStats = {
    id: string;
    name: string;
    email: string;
    role: "ADMIN" | "REGULAR";
    emailVerified: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: {
        articles: number;
    };
};

export async function getUsers(params: GetUsersParams): Promise<{
    users: UserWithStats[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}> {
    const { page, limit, search } = params;

    const where = search
        ? {
              OR: [
                  { name: { contains: search, mode: "insensitive" as const } },
                  { email: { contains: search, mode: "insensitive" as const } },
              ],
          }
        : {};

    const [users, total] = await Promise.all([
        prisma.user.findMany({
            where,
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                emailVerified: true,
                createdAt: true,
                updatedAt: true,
                _count: {
                    select: {
                        articles: true,
                    },
                },
            },
            orderBy: { createdAt: "desc" },
            skip: (page - 1) * limit,
            take: limit,
        }),
        prisma.user.count({ where }),
    ]);

    return {
        users: users as UserWithStats[],
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
    };
}

export async function getUserStats(): Promise<{
    totalUsers: number;
    adminUsers: number;
    regularUsers: number;
    verifiedUsers: number;
    recentRegistrations: number; // last 30 days
}> {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const [totalUsers, adminUsers, regularUsers, verifiedUsers, recentRegistrations] = await Promise.all([
        prisma.user.count(),
        prisma.user.count({ where: { role: "ADMIN" } }),
        prisma.user.count({ where: { role: "REGULAR" } }),
        prisma.user.count({ where: { emailVerified: true } }),
        prisma.user.count({ where: { createdAt: { gte: thirtyDaysAgo } } }),
    ]);

    return {
        totalUsers,
        adminUsers,
        regularUsers,
        verifiedUsers,
        recentRegistrations,
    };
}