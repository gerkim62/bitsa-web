import { after } from "next/server";
import { prisma } from "@/lib/prisma";
import { purgeCache } from "../caching/utils";
import type { ActivityLogData } from "./types";

/**
 * Logs an activity asynchronously using Next.js's `after` function.
 * This ensures logging doesn't block the response to the user.
 *
 * @param data - The activity log data
 * @param data.actorId - ID of the user performing the action
 * @param data.summary - Concise summary of the activity (max 100 chars recommended)
 * @param data.verbose - Detailed description of the activity with all relevant context
 */
export function logActivity(data: ActivityLogData) {
  after(async () => {
    try {
      await prisma.activityLog.create({
        data: {
          actorId: data.actorId,
          summary: data.summary,
          verbose: data.verbose,
        },
      });
      purgeCache([
        {
          mode: "swr",
          model: "ActivityLog",
        },
      ]);
    } catch (error) {
      // Log the error but don't throw - we don't want logging failures to affect user experience
      console.error("Failed to log activity:", error, {
        actorId: data.actorId,
        summary: data.summary,
      });
    }
  });
}
