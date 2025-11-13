import { prisma } from "@/lib/prisma";
import { sendSecurityAccountChangesEmail } from "@/services/email/security-account-changes/send";

export interface RoleChangeNotificationData {
  targetId: string;
  targetName: string;
  targetEmail: string;
  oldRole: string;
  newRole: string;
  changedById?: string;
  changedByName?: string;
}

export async function createRoleChangeNotification(data: RoleChangeNotificationData) {
  const { targetId, targetEmail, oldRole, newRole, changedByName } = data;

  const title = "Account Role Updated";
  const message = `Your account role changed from ${oldRole} to ${newRole}.${changedByName ? ` Changed by ${changedByName}.` : ""}`;

  // Create in-app notification
  const notification = await prisma.notification.create({
    data: {
      title,
      message,
      recipientId: targetId,
      link: {
        create: {
          isOutsideApp: false,
          url: "/my/profile",
        },
      },
    },
  });

  // Send security email about role change
  try {
    await sendSecurityAccountChangesEmail({
      to: targetEmail,
      changeType: "Role Change",
      details: `Your role was changed from ${oldRole} to ${newRole}.${changedByName ? ` Changed by ${changedByName}.` : ""}`,
    });
  } catch (error) {
    console.error("Failed to send role change email:", error);
  }

  return notification;
}
