import "server-only";

import { Role } from "@/prisma/generated";
import { createMiddleware } from "next-safe-action";
import { forbidden, unauthorized } from "next/navigation";
import { getServerSessionWithCaching } from "../cached-auth-fns";

export const authenticate = createMiddleware().define(async ({ next }) => {
  // Execute auth calls in parallel for better performance
  const session = await getServerSessionWithCaching();

  if (!session) {
    throw unauthorized();
  }

  return next({
    ctx: {
      session,
    },
  });
});

export const authorize = function (
  role: Role,
  {}: { showForbiddenPage?: boolean } = {}
) {
  return createMiddleware().define(async ({ next }) => {
    // console.warn("authorize is not implemented yet.", role);
    try {
      const session = await getServerSessionWithCaching();

      if (!session) {
        throw unauthorized();
      }

      // dont respect to not respect showForbiddenPage for now
      if (role !== session.user.role) {
        throw forbidden();
      }

      return next({
        ctx: {
          permitted: true,
          session,
        },
      });
    } catch (error) {
      throw error;
    }
  });
};
