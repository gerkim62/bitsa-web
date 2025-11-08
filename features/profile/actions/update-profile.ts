"use server";

import { prisma } from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { updateProfileSchema } from "../schemas/update-profile";

export const updateProfileAction = actionClient
  .use(authenticate)
  .schema(updateProfileSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { name, image } = parsedInput;
    const { session } = ctx;

    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        name,
        ...(image !== undefined && { image: image || null }),
      },
    });

    return {
      success: true,
      message: "Profile updated successfully",
      payload: { name, image },
      pagination: false,
      logged: true,
    };
  });
