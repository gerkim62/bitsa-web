import { prisma } from "@/lib/prisma";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { purgeCache } from "@/services/caching/utils";
import { logActivity, ActivityMessages } from "@/services/logging/activity-logger";
import { sendEmailVerificationEmail } from "@/services/email/email-verification/send";
import { sendPasswordResetEmail } from "@/services/email/password-reset/send";
import { createLoginNotification } from "@/features/notifications/server/login-detection";
import { sendSecurityAccountChangesEmail } from "@/services/email/security-account-changes/send";
import { UAParser } from "ua-parser-js";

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
      update: {
        after: async (user) => {
          // Check if email was just verified
          if (user.emailVerified) {
            try {
              // Send security email notification for email verification
              await sendSecurityAccountChangesEmail({
                to: user.email,
                changeType: "Email Verified",
                details: "Your email address has been successfully verified.",
              });

        
            } catch (error) {
              console.error("Failed to send email verification notification:", error);
            }
          }

          // Purge user cache
          purgeCache({
            model: "User",
            id: user.id,
            mode: "immediate",
          });
        },
      },
    },
    account: {
      update: {
        after: async (account) => {
          // Check for password changes
          if (account.password) {
            try {
              const user = await prisma.user.findUnique({
                where: { id: account.userId },
                select: { email: true },
              });

              if (user) {
                // Send security email notification
                await sendSecurityAccountChangesEmail({
                  to: user.email,
                  changeType: "Password Changed",
                  details: "Your password has been successfully changed. If you did not make this change, please secure your account immediately.",
                });

            
              }
            } catch (error) {
              console.error("Failed to send password change notification:", error);
            }
          }
        },
      },
    },
    session: {
      create: {
        after: async (session) => {
          // Check for new login from different device/location
          try {
            const parser = new UAParser(session.userAgent || "");
            const device = parser.getDevice();
            const browser = parser.getBrowser();
            const os = parser.getOS();

            await createLoginNotification({
              userId: session.userId,
              ipAddress: session.ipAddress || "unknown",
              userAgent: session.userAgent || "unknown",
              device: `${device.vendor || ""} ${device.model || ""} ${device.type || ""}`.trim() || "Unknown Device",
              browser: `${browser.name || ""} ${browser.version || ""}`.trim() || "Unknown Browser",
              os: `${os.name || ""} ${os.version || ""}`.trim() || "Unknown OS",
            });
          } catch (error) {
            // Log error but don't fail the login
            console.error("Failed to create login notification:", error);
          }
        },
      },
    },
  },
});