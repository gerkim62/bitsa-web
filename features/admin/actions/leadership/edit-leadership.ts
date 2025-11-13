"use server";

import { prisma } from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { purgeCache } from "@/services/caching/utils";
import { editLeadershipSchema } from "../../schemas/leadership";

export const editLeadershipAction = actionClient
  .inputSchema(editLeadershipSchema)
  .use(authorize("ADMIN"))
  .action(async ({ parsedInput: { id, name, role, phone, email, image, displayOrder } }) => {
    try {
      // Check if leadership member exists
      const existingLeadership = await prisma.leadership.findUnique({
        where: { id },
      });

      if (!existingLeadership) {
        return {
          success: false,
          message: "Leadership member not found",
          logged: true,
        };
      }

      const leadership = await prisma.leadership.update({
        where: { id },
        data: {
          name,
          role,
          phone,
          email,
          imageUrl: image?.url || null,
          displayOrder: displayOrder ?? existingLeadership.displayOrder,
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
        message: "Leadership member updated successfully",
        payload: leadership,
        pagination: false,
        logged: true,
      };
    } catch {
      return {
        success: false,
        message: "Failed to update leadership member",
        logged: true,
      };
    }
  });