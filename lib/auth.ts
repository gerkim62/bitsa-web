import { prisma } from "@/lib/prisma";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { purgeCache } from "@/services/caching/utils";
import { logActivity, ActivityMessages } from "@/services/logging/activity-logger";
import { sendEmailVerificationEmail } from "@/services/email/email-verification/send";
import { sendPasswordResetEmail } from "@/services/email/password-reset/send";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  trustedOrigins: ["http://192.168.137.1:3000", "http://localhost:3000", "http://10.152.195.18:3000"],
  onAPIError: {
    errorURL: "/auth-error",
  },
  user: {
    additionalFields: {
      role: {
        type: ["REGULAR", "ADMIN"],
        required: true,
        defaultValue: "REGULAR",
        input: false,
      },
    },
  },
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
    autoSignIn: true,
    requireEmailVerification: true,
    sendResetPassword: async ({ user, url }) => {
      await sendPasswordResetEmail({
        resetLink: url,
        to: user.email,
      });
    },
    redirectTo: "/reset-password",
    expiresIn: 60 * 60, // 1 hour
  },
  emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      await sendEmailVerificationEmail({
        verificationLink: url,
        to: user.email,
      });
    },
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    redirectTo: "/email-verified",
    expiresIn: 60 * 60 * 24, // 24 hours
  },
  socialProviders: {},
  plugins: [],
  databaseHooks: {
    user: {
      create: {
        after: async (user) => {
          // Purge user cache since a new user was created
          purgeCache({
            model: "User",
            mode: "swr",
          });

          // Log the user registration activity
          logActivity({
            actorId: user.id,
            ...ActivityMessages.userRegistered({ email: user.email }),
          });
        },
      },
    },
  },
});