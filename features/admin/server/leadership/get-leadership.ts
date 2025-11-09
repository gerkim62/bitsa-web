import actionClient from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { PaginationInputSchema } from "@/shared/pagination/schema";
import { prisma } from "@/lib/prisma";
import { createPaginationMeta } from "@/shared/pagination/utils";
import { enrollToCaching } from "@/services/caching/utils";

const getLeadership = actionClient
  .inputSchema(PaginationInputSchema)
  .use(authorize("ADMIN", { showForbiddenPage: true }))
  .action(async ({ parsedInput: { page, limit, offset } }) => {
    const { leadership, totalCount } = await fetchLeadershipWithCaching({
      limit,
      offset,
    });

    return {
      success: true,
      logged: false,
      message: "Leadership retrieved successfully",
      payload: leadership,
      pagination: createPaginationMeta({
        total: totalCount,
        page,
        limit,
      }),
    };
  });

async function fetchLeadershipWithCaching({
  limit,
  offset,
}: {
  limit: number;
  offset: number;
}) {
  "use cache";

  // Enroll to caching for Leadership model
  enrollToCaching({ model: "Leadership" });

  const leadershipPromise = prisma.leadership.findMany({
    orderBy: { displayOrder: "asc" },
    take: limit,
    skip: offset,
  });
  const totalCountPromise = prisma.leadership.count();

  const [leadership, totalCount] = await Promise.all([
    leadershipPromise,
    totalCountPromise,
  ]);

  return { leadership, totalCount };
}

export default getLeadership;