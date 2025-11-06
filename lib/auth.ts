import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "@/lib/prisma";
import { authClient } from "./auth-client";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  trustedOrigins: ["http://192.168.137.1:3000", "http://localhost:3000"],
  onAPIError: {
    errorURL: "/auth-error",
  },
  user: {
    additionalFields: {
      role: {
        type: ["REGULAR", "ADMIN"],
        required: false,
        defaultValue: "REGULAR",
        input: false,
      },
    },
  },
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
    autoSignIn: true,
  },
  socialProviders: {},
  plugins: [],
});