import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { z } from "zod";
import { createPaginationMeta } from "@/shared/pagination/utils";

// Extended pagination schema with search
const UsersPaginationSchema = z
  .object({
    page: z.number().int().min(1, "Page must be at least 1").catch(1),
    limit: z
      .number()
      .int()
      .min(1, "Limit must be at least 1")
      .max(100, "Limit cannot exceed 100")
      .catch(10),
    q: z.string().optional(), // search query
  })
  .transform((data) => ({
    ...data,
    offset: (data.page - 1) * data.limit,
  }));

export const getUsers = actionClient
  .inputSchema(UsersPaginationSchema)
  .use(authorize("ADMIN"))
  .action(async ({ parsedInput: { page, limit, offset, q } }) => {
    try {
      const { users, totalCount } = await fetchUsersWithCaching({
        limit,
        offset,
        q,
      });

      return {
        success: true,
        message: "Users retrieved successfully.",
        payload: users,
        pagination: createPaginationMeta({
          total: totalCount,
          page,
          limit,
        }),
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching users:", error);
      return {
        success: false,
        message: "Failed to retrieve users. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchUsersWithCaching({
  limit,
  offset,
  q,
}: {
  limit: number;
  offset: number;
  q?: string;
}) {
  "use cache";

  // Enroll to caching for User model
  enrollToCaching({ model: "User" });

  const where = q
    ? {
        OR: [
          { name: { contains: q, mode: "insensitive" as const } },
          { email: { contains: q, mode: "insensitive" as const } },
        ],
      }
    : {};

  const usersPromise = prisma.user.findMany({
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
    take: limit,
    skip: offset,
  });

  const totalCountPromise = prisma.user.count({ where });

  const [users, totalCount] = await Promise.all([
    usersPromise,
    totalCountPromise,
  ]);

  return { users, totalCount };
}

export const getUserStats = actionClient
  .use(authorize("ADMIN"))
  .action(async () => {
    try {
      const stats = await fetchUserStatsWithCaching();

      return {
        success: true,
        message: "User stats retrieved successfully.",
        payload: stats,
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching user stats:", error);
      return {
        success: false,
        message: "Failed to retrieve user stats. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchUserStatsWithCaching(): Promise<{
  totalUsers: number;
  adminUsers: number;
  regularUsers: number;
  verifiedUsers: number;
  recentRegistrations: number; // last 30 days
}> {
  "use cache";

  // Enroll to caching for User model
  enrollToCaching({ model: "User" });

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const [
    totalUsers,
    adminUsers,
    regularUsers,
    verifiedUsers,
    recentRegistrations,
  ] = await Promise.all([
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