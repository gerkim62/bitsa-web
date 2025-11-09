import { after } from "next/server";
import { prisma } from "@/lib/prisma";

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
  userRoleChanged: (actorName: string, targetName: string, oldRole: string, newRole: string) => ({
    summary: `User role updated`,
    verbose: `${actorName} changed ${targetName}'s role from ${oldRole} to ${newRole} at ${new Date().toISOString()}`,
  }),

  // Announcement Management
  announcementCreated: (actorName: string, title: string, contentLength: number) => ({
    summary: `Announcement created`,
    verbose: `${actorName} created announcement "${title}" with ${contentLength} characters of content at ${new Date().toISOString()}`,
  }),

  announcementUpdated: (actorName: string, title: string, oldTitle?: string) => ({
    summary: `Announcement updated`,
    verbose: `${actorName} updated announcement "${oldTitle || title}" to "${title}" at ${new Date().toISOString()}`,
  }),

  announcementDeleted: (actorName: string, title: string) => ({
    summary: `Announcement deleted`,
    verbose: `${actorName} deleted announcement "${title}" at ${new Date().toISOString()}`,
  }),

  // Leadership Management
  leadershipCreated: (actorName: string, name: string, role: string) => ({
    summary: `Leadership member added`,
    verbose: `${actorName} added ${name} as ${role} to leadership team at ${new Date().toISOString()}`,
  }),

  leadershipUpdated: (actorName: string, name: string, oldRole?: string, newRole?: string) => ({
    summary: `Leadership member updated`,
    verbose: `${actorName} updated leadership member ${name}${oldRole ? ` from ${oldRole}` : ''}${newRole ? ` to ${newRole}` : ''} at ${new Date().toISOString()}`,
  }),

  leadershipDeleted: (actorName: string, name: string, role: string) => ({
    summary: `Leadership member removed`,
    verbose: `${actorName} removed ${name} (${role}) from leadership team at ${new Date().toISOString()}`,
  }),

  // Contact Management
  contactUpdated: (actorName: string, changes: string[]) => ({
    summary: `Contact info updated`,
    verbose: `${actorName} updated contact information: ${changes.join(', ')} at ${new Date().toISOString()}`,
  }),

  // Article Management
  articleCreated: (actorName: string, title: string, tags: string[]) => ({
    summary: `Article submitted`,
    verbose: `${actorName} submitted article "${title}" with tags [${tags.join(', ')}] for review at ${new Date().toISOString()}`,
  }),

  articleUpdated: (actorName: string, title: string, changes: string[]) => ({
    summary: `Article updated`,
    verbose: `${actorName} updated article "${title}": ${changes.join(', ')} at ${new Date().toISOString()}`,
  }),

  articlePublished: (actorName: string, title: string, authorName: string) => ({
    summary: `Article published`,
    verbose: `${actorName} published article "${title}" by ${authorName} at ${new Date().toISOString()}`,
  }),

  articleRejected: (actorName: string, title: string, authorName: string, reason?: string) => ({
    summary: `Article rejected`,
    verbose: `${actorName} rejected article "${title}" by ${authorName}${reason ? ` with reason: ${reason}` : ''} at ${new Date().toISOString()}`,
  }),

  // Profile Management
  profileUpdated: (actorName: string, changes: string[]) => ({
    summary: `Profile updated`,
    verbose: `${actorName} updated their profile: ${changes.join(', ')} at ${new Date().toISOString()}`,
  }),

  // Authentication
  userLoggedIn: (userName: string, method: string) => ({
    summary: `User logged in`,
    verbose: `${userName} logged in using ${method} at ${new Date().toISOString()}`,
  }),

  userLoggedOut: (userName: string) => ({
    summary: `User logged out`,
    verbose: `${userName} logged out at ${new Date().toISOString()}`,
  }),

  userRegistered: (userName: string, email: string) => ({
    summary: `New user registered`,
    verbose: `${userName} (${email}) registered new account at ${new Date().toISOString()}`,
  }),

  // File Uploads
  fileUploaded: (userName: string, filename: string, size: number, type: string) => ({
    summary: `File uploaded`,
    verbose: `${userName} uploaded ${filename} (${(size / 1024 / 1024).toFixed(2)}MB, ${type}) at ${new Date().toISOString()}`,
  }),
} as const;