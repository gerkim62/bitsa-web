import { after } from "next/server";
import { prisma } from "@/lib/prisma";
import diffObjects from "@/shared/utils/diff-objects";
import { formatDateTime } from "@/lib/formaters";
import { purgeCache } from "../caching/utils";
/**
 * Formats data objects in a user-friendly way for activity logs
 */
function formatDataForUser(data: Record<string, unknown>): string {
  const entries = Object.entries(data);
  if (entries.length === 0) return "No data";

  const formatted = entries.map(([key, value]) => {
    let displayValue: string;

    if (value === null) displayValue = "null";
    else if (value === undefined) displayValue = "undefined";
    else if (typeof value === "string") {
      displayValue =
        value.length > 50 ? `"${value.slice(0, 47)}..."` : `"${value}"`;
    } else if (typeof value === "boolean") displayValue = value.toString();
    else if (typeof value === "number") displayValue = value.toString();
    else if (value instanceof Date) displayValue = formatDateTime(value);
    else if (Array.isArray(value)) {
      displayValue = `[${value.length} item${value.length !== 1 ? "s" : ""}]`;
    } else if (typeof value === "object") {
      const objKeys = Object.keys(value ?? {});
      displayValue = `{${objKeys.length} field${
        objKeys.length !== 1 ? "s" : ""
      }}`;
    } else {
      displayValue = String(value);
    }

    return `  ${key}: ${displayValue}`;
  });

  return formatted.join("\n");
}

export interface ActivityLogData {
  actorId: string;
  summary: string;
  verbose: string;
}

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

/**
 * Helper function to create standardized activity log messages
 */
export const ActivityMessages = {
  // User Management
  userRoleChanged: (
    actorName: string,
    targetName: string,
    targetEmail: string,
    before: Record<string, unknown>,
    after: Record<string, unknown>
  ) => ({
    summary: `User role updated`,
    verbose: `Role change by ${actorName} for user ${targetName} (${targetEmail}):\n${diffObjects(
      before,
      after
    )}`,
  }),

  // Announcement Management
  announcementCreated: (
    actorName: string,
    title: string,
    data: Record<string, unknown>
  ) => ({
    summary: `Announcement created`,
    verbose: `Announcement "${title}" created by ${actorName}:\n${formatDataForUser(
      data
    )}`,
  }),

  announcementUpdated: (
    actorName: string,
    title: string,
    before: Record<string, unknown>,
    after: Record<string, unknown>
  ) => ({
    summary: `Announcement updated`,
    verbose: `Announcement "${title}" updated by ${actorName}:\n${diffObjects(
      before,
      after
    )}`,
  }),

  announcementDeleted: (
    actorName: string,
    title: string,
    data: Record<string, unknown>
  ) => ({
    summary: `Announcement deleted`,
    verbose: `Announcement "${title}" deleted by ${actorName}:\nDeleted data: ${formatDataForUser(
      data
    )}`,
  }),

  // Leadership Management
  leadershipCreated: (
    actorName: string,
    name: string,
    data: Record<string, unknown>
  ) => ({
    summary: `Leadership member added`,
    verbose: `Leadership profile for "${name}" created by ${actorName}:\n${formatDataForUser(
      data
    )}`,
  }),

  leadershipUpdated: (
    actorName: string,
    name: string,
    before: Record<string, unknown>,
    after: Record<string, unknown>
  ) => ({
    summary: `Leadership member updated`,
    verbose: `Leadership profile for "${name}" updated by ${actorName}:\n${diffObjects(
      before,
      after
    )}`,
  }),

  leadershipDeleted: (
    actorName: string,
    name: string,
    data: Record<string, unknown>
  ) => ({
    summary: `Leadership member removed`,
    verbose: `Leadership profile for "${name}" deleted by ${actorName}:\nDeleted data: ${formatDataForUser(
      data
    )}`,
  }),

  // Contact Management
  contactUpdated: (
    actorName: string,
    before: Record<string, unknown>,
    after: Record<string, unknown>
  ) => ({
    summary: `Contact info updated`,
    verbose: `Contact information updated by ${actorName}:\n${diffObjects(
      before,
      after
    )}`,
  }),

  // Article Management
  articleCreated: (
    actorName: string,
    title: string,
    data: Record<string, unknown>
  ) => ({
    summary: `Article submitted`,
    verbose: `Article "${title}" created by ${actorName}:\n${formatDataForUser(
      data
    )}`,
  }),

  articleUpdated: (
    actorName: string,
    title: string,
    before: Record<string, unknown>,
    after: Record<string, unknown>
  ) => ({
    summary: `Article updated`,
    verbose: `Article "${title}" updated by ${actorName}:\n${diffObjects(
      before,
      after
    )}`,
  }),

  articleDeleted: (
    actorName: string,
    title: string,
    data: Record<string, unknown>
  ) => ({
    summary: `Article deleted`,
    verbose: `Article "${title}" deleted by ${actorName}:\nDeleted data: ${formatDataForUser(
      data
    )}`,
  }),

  articlePublished: (
    actorName: string,
    title: string,
    authorName: string,
    before: Record<string, unknown>,
    after: Record<string, unknown>
  ) => ({
    summary: `Article published`,
    verbose: `Article "${title}" by ${authorName} published by ${actorName}:\n${diffObjects(
      before,
      after
    )}`,
  }),

  articleRejected: (
    actorName: string,
    title: string,
    authorName: string,
    reason: string,
    before: Record<string, unknown>,
    after: Record<string, unknown>
  ) => ({
    summary: `Article rejected`,
    verbose: `Article "${title}" by ${authorName} rejected by ${actorName} with reason: ${reason}:\n${diffObjects(
      before,
      after
    )}`,
  }),

  articleStatusChanged: (
    actorName: string,
    title: string,
    authorName: string,
    authorEmail: string,
    before: Record<string, unknown>,
    after: Record<string, unknown>
  ) => ({
    summary: `Article status changed`,
    verbose: `Article "${title}" by ${authorName} (${authorEmail}) status changed by ${actorName}:\n${diffObjects(
      before,
      after
    )}`,
  }),

  // Profile Management
  profileUpdated: (
    actorName: string,
    before: Record<string, unknown>,
    after: Record<string, unknown>
  ) => ({
    summary: `Profile updated`,
    verbose: `Profile updated by ${actorName}:\n${diffObjects(before, after)}`,
  }),

  // Authentication
  userLoggedIn: (userName: string, method: string) => ({
    summary: `User logged in`,
    verbose: `${userName} logged in using ${method} at ${formatDateTime(
      new Date()
    )}`,
  }),

  userLoggedOut: (userName: string) => ({
    summary: `User logged out`,
    verbose: `${userName} logged out at ${formatDateTime(new Date())}`,
  }),

  userRegistered: (userName: string, email: string) => ({
    summary: `New user registered`,
    verbose: `${userName} (${email}) registered new account at ${formatDateTime(
      new Date()
    )}`,
  }),

  // File Uploads
  fileUploaded: (
    userName: string,
    filename: string,
    size: number,
    type: string
  ) => ({
    summary: `File uploaded`,
    verbose: `${userName} uploaded ${filename} (${(size / 1024 / 1024).toFixed(
      2
    )}MB, ${type}) at ${formatDateTime(new Date())}`,
  }),

  // Event Management
  eventCreated: (
    actorName: string,
    name: string,
    data: Record<string, unknown>
  ) => ({
    summary: `Event created`,
    verbose: `Event "${name}" created by ${actorName}:\n${formatDataForUser(
      data
    )}`,
  }),

  eventUpdated: (
    actorName: string,
    name: string,
    before: Record<string, unknown>,
    after: Record<string, unknown>
  ) => ({
    summary: `Event updated`,
    verbose: `Event "${name}" updated by ${actorName}:\n${diffObjects(
      before,
      after
    )}`,
  }),

  eventDeleted: (
    actorName: string,
    name: string,
    data: Record<string, unknown>
  ) => ({
    summary: `Event deleted`,
    verbose: `Event "${name}" deleted by ${actorName}:\nDeleted data: ${formatDataForUser(
      data
    )}`,
  }),
} as const;