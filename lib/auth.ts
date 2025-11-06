import env from "@/env";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "@/lib/prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  trustedOrigins: ["http://192.168.137.1:3000", "http://localhost:3000"],
  onAPIError: {
    errorURL: "/auth-error",
  },
  socialProviders: {},
  plugins: [],
});
