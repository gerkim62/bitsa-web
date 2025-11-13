"use server";

import { prisma } from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { purgeCache } from "@/services/caching/utils";
import { createLeadershipSchema } from "../../schemas/leadership";
import {
  logActivity,
  ActivityMessages,
} from "@/services/logging/activity-logger";

export const createLeadershipAction = actionClient
  .inputSchema(createLeadershipSchema)
  .use(authorize("ADMIN"))
  .action(
    async ({
      parsedInput: { name, role, phone, email, image, displayOrder },
      ctx,
    }) => {
      try {
        const leadership = await prisma.leadership.create({
          data: {
            name,
            role,
            phone,
            email,
            imageUrl: image?.url || null,
            displayOrder: displayOrder ?? 0,
          },
        });

        // Log the activity
        const currentUser = await prisma.user.findUnique({
          where: { id: ctx.session.user.id },
          select: { name: true },
        });

        if (currentUser) {
          logActivity({
            actorId: ctx.session.user.id,
            ...ActivityMessages.leadershipCreated({
              name,
              data: {
                name,
                role,
                phone,
                email,
                imageUrl: image?.url || null,
                displayOrder: leadership.displayOrder,
                createdAt: leadership.createdAt,
              },
            }),
          });
        }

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
    }
  );