"use server";

import { prisma } from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { updateNameSchema } from "../schemas/update-name";

export const updateNameAction = actionClient
  .use(authenticate)
  .schema(updateNameSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { name } = parsedInput;
    const { session } = ctx;

    await prisma.user.update({
      where: { id: session.user.id },
      data: { name },
    });

    return {
      success: true,
      message: "Name updated successfully",
      payload: { name },
      pagination: false,
      logged: true,
    };
  });
