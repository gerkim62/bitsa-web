"use server";

import actionClient from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { purgeCache } from "@/services/caching/utils";
import z from "zod";
import { prisma } from "@/lib/prisma";

const deleteLeadership = actionClient
  .inputSchema(
    z.object({
      id: z.number(),
    })
  )
  .use(authorize("ADMIN", { showForbiddenPage: false }))
  .action(async ({ parsedInput: { id } }) => {
    // Delete the leadership member
    const leadership = await prisma.leadership.delete({
      where: { id },
    });
    // Revalidate cache
    purgeCache([
      {
        mode: "immediate",
        model: "Leadership",
        id,
      },
    ]);
    return {
      success: true,
      message: "Leadership member deleted successfully",
      logged: true,
      pagination: false,
      payload: leadership,
    };
  });

export default deleteLeadership;