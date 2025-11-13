"use server";

import { createSecurityUpdateNotification } from "@/features/notifications/server/security-update";

export async function sendSecurityUpdateNotification(userId: string, changeType: string, details: string) {
  try {
    await createSecurityUpdateNotification({
      userId,
      changeType,
      details,
    });
  } catch (error) {
    console.error("Failed to send security update notification:", error);
    // Don't fail the main operation if notification fails
  }
}