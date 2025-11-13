import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import { createPaginationMeta } from "@/shared/pagination/utils";
import actionClient from "@/lib/safe-action";
import { z } from "zod";

const GetLeadershipInputSchema = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(12),
});

export const getLeadership = actionClient
  .inputSchema(GetLeadershipInputSchema)
  .action(async ({ parsedInput: { page, limit } }) => {
    try {
      const { leadership, total } = await fetchLeadershipWithCaching(
        page,
        limit
      );

      const pagination = createPaginationMeta({
        page,
        limit,
        total,
      });

      return {
        success: true,
        message: "Leadership team retrieved successfully.",
        payload: leadership,
        pagination,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching leadership:", error);
      return {
        success: false,
        message: "Failed to retrieve leadership team. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchLeadershipWithCaching(page: number, limit: number) {
  "use cache";

  // Enroll to caching for Leadership model
  enrollToCaching({ model: "Leadership" });

  const skip = (page - 1) * limit;

  const [leadership, total] = await Promise.all([
    prisma.leadership.findMany({
      orderBy: { displayOrder: "asc" },
      skip,
      take: limit,
    }),
    prisma.leadership.count(),
  ]);

  return { leadership, total };
}