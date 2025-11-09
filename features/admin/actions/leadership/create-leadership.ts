"use server";

import { prisma } from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { purgeCache } from "@/services/caching/utils";
import { createLeadershipSchema } from "../../schemas/leadership";

export const createLeadershipAction = actionClient
  .inputSchema(createLeadershipSchema)
  .use(authorize("ADMIN"))
  .action(async ({ parsedInput: { name, role, phone, email, imageUrl, displayOrder } }) => {
    try {
      const leadership = await prisma.leadership.create({
        data: {
          name,
          role,
          phone,
          email,
          imageUrl,
          displayOrder: displayOrder ?? 0,
        },
      });

      // Revalidate cache
      purgeCache([
        {
          mode: "immediate",
          model: "Leadership",
          id: leadership.id,
        },
      ]);

      return {
        success: true,
        message: "Leadership member created successfully",
        payload: leadership,
        pagination: false,
        logged: true,
      };
    } catch {
      return {
        success: false,
        message: "Failed to create leadership member",
        logged: true,
      };
    }
  });