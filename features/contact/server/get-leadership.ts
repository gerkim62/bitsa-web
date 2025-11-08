import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import actionClient from "@/lib/safe-action";
import { z } from "zod";

const GetLeadershipInputSchema = z.object({});

export const getLeadership = actionClient
  .inputSchema(GetLeadershipInputSchema)
  .action(async () => {
    try {
      const leadership = await fetchLeadershipWithCaching();

      return {
        success: true,
        message: "Leadership team retrieved successfully.",
        payload: leadership,
        pagination: false,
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

async function fetchLeadershipWithCaching() {
  "use cache";

  // Enroll to caching for Leadership model
  enrollToCaching({ model: "Leadership" });

  const leadership = await prisma.leadership.findMany({
    orderBy: { displayOrder: "asc" },
  });

  return leadership;
}