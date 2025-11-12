import {diffObjects} from "@/shared/utils/diff-objects";
import { formatDateTime } from "@/lib/formaters";
import { formatDataForUser } from "./formatters";

/**
 * Helper function to create standardized activity log messages
 */
export const ActivityMessages = {
  // User Management
  userRoleChanged: ({
    targetName,
    targetEmail,
    before,
    after,
  }: {
    targetName: string;
    targetEmail: string;
    before: Record<string, unknown>;
    after: Record<string, unknown>;
  }) => ({
    summary: `User role updated`,
    verbose: `┌─ Role Change\n│ Target: ${targetName} (${targetEmail})\n│\n${diffObjects(
      before,
      after
    )}`,
  }),

  // Announcement Management
  announcementCreated: ({
    title,
    data,
  }: {
    title: string;
    data: Record<string, unknown>;
  }) => ({
    summary: `Announcement created`,
    verbose: `┌─ New Announcement\n│ Title: "${title}"\n│\n${formatDataForUser(
      data
    )}`,
  }),

  announcementUpdated: ({
    title,
    before,
    after,
  }: {
    title: string;
    before: Record<string, unknown>;
    after: Record<string, unknown>;
  }) => ({
    summary: `Announcement updated`,
    verbose: `┌─ Announcement Modified\n│ Title: "${title}"\n│\n${diffObjects(
      before,
      after
    )}`,
  }),

  announcementDeleted: ({
    title,
    data,
  }: {
    title: string;
    data: Record<string, unknown>;
  }) => ({
    summary: `Announcement deleted`,
    verbose: `┌─ Announcement Removed\n│ Title: "${title}"\n│\n└─ Deleted Data:\n${formatDataForUser(
      data
    )}`,
  }),

  // Leadership Management
  leadershipCreated: ({
    name,
    data,
  }: {
    name: string;
    data: Record<string, unknown>;
  }) => ({
    summary: `Leadership member added`,
    verbose: `┌─ New Leadership Profile\n│ Name: "${name}"\n│\n${formatDataForUser(
      data
    )}`,
  }),

  leadershipUpdated: ({
    name,
    before,
    after,
  }: {
    name: string;
    before: Record<string, unknown>;
    after: Record<string, unknown>;
  }) => ({
    summary: `Leadership member updated`,
    verbose: `┌─ Leadership Profile Modified\n│ Name: "${name}"\n│\n${diffObjects(
      before,
      after
    )}`,
  }),

  leadershipDeleted: ({
    name,
    data,
  }: {
    name: string;
    data: Record<string, unknown>;
  }) => ({
    summary: `Leadership member removed`,
    verbose: `┌─ Leadership Profile Removed\n│ Name: "${name}"\n│\n└─ Deleted Data:\n${formatDataForUser(
      data
    )}`,
  }),

  // Contact Management
  contactUpdated: ({
    before,
    after,
  }: {
    before: Record<string, unknown>;
    after: Record<string, unknown>;
  }) => ({
    summary: `Contact info updated`,
    verbose: `┌─ Contact Information Modified\n│\n${diffObjects(
      before,
      after
    )}`,
  }),

  // Article Management
  articleCreated: ({
    title,
    data,
  }: {
    title: string;
    data: Record<string, unknown>;
  }) => ({
    summary: `Article submitted`,
    verbose: `┌─ New Article Submission\n│ Title: "${title}"\n│\n${formatDataForUser(
      data
    )}`,
  }),

  articleUpdated: ({
    title,
    before,
    after,
  }: {
    title: string;
    before: Record<string, unknown>;
    after: Record<string, unknown>;
  }) => ({
    summary: `Article updated`,
    verbose: `┌─ Article Modified\n│ Title: "${title}"\n│\n${diffObjects(
      before,
      after
    )}`,
  }),

  articleDeleted: ({
    title,
    data,
  }: {
    title: string;
    data: Record<string, unknown>;
  }) => ({
    summary: `Article deleted`,
    verbose: `┌─ Article Removed\n│ Title: "${title}"\n│\n└─ Deleted Data:\n${formatDataForUser(
      data
    )}`,
  }),

  articlePublished: ({
    title,
    authorName,
    before,
    after,
  }: {
    title: string;
    authorName: string;
    before: Record<string, unknown>;
    after: Record<string, unknown>;
  }) => ({
    summary: `Article published`,
    verbose: `┌─ Article Published\n│ Title: "${title}"\n│ Author: ${authorName}\n│\n${diffObjects(
      before,
      after
    )}`,
  }),

  articleRejected: ({
    title,
    authorName,
    before,
    after,
  }: {
    title: string;
    authorName: string;
    before: Record<string, unknown>;
    after: Record<string, unknown>;
  }) => ({
    summary: `Article rejected`,
    verbose: `┌─ Article Rejected\n│ Title: "${title}"\n│ Author: ${authorName}\n│\n${diffObjects(
      before,
      after
    )}`,
  }),

  articleStatusChanged: ({
    title,
    authorName,
    authorEmail,
    before,
    after,
  }: {
    title: string;
    authorName: string;
    authorEmail: string;
    before: Record<string, unknown>;
    after: Record<string, unknown>;
  }) => ({
    summary: `Article status changed`,
    verbose: `┌─ Article Status Update\n│ Title: "${title}"\n│ Author: ${authorName} (${authorEmail})\n│\n${diffObjects(
      before,
      after
    )}`,
  }),

  // Comment Management
  commentDeleted: ({
    articleId,
    commentId,
  }: {
    articleId: number;
    commentId: number;
  }) => ({
    summary: `Comment deleted`,
    verbose: `┌─ Comment Removed\n│ Article ID: ${articleId}\n│ Comment ID: ${commentId}\n│ Timestamp: ${formatDateTime(
      new Date()
    )}`,
  }),

  commentEdited: ({
    articleId,
    commentId,
  }: {
    articleId: number;
    commentId: number;
  }) => ({
    summary: `Comment edited`,
    verbose: `┌─ Comment Modified\n│ Article ID: ${articleId}\n│ Comment ID: ${commentId}\n│ Timestamp: ${formatDateTime(
      new Date()
    )}`,
  }),

  // Profile Management
  profileUpdated: ({
    before,
    after,
  }: {
    before: Record<string, unknown>;
    after: Record<string, unknown>;
  }) => ({
    summary: `Profile updated`,
    verbose: `┌─ Profile Modified\n│\n${diffObjects(before, after)}`,
  }),

  // Authentication
  userLoggedIn: ({ method }: { method: string }) => ({
    summary: `User logged in`,
    verbose: `┌─ Login Event\n│ Method: ${method}\n│ Timestamp: ${formatDateTime(
      new Date()
    )}`,
  }),

  userLoggedOut: () => ({
    summary: `User logged out`,
    verbose: `┌─ Logout Event\n│ Timestamp: ${formatDateTime(new Date())}`,
  }),

  userRegistered: ({ email }: { email: string }) => ({
    summary: `New user registered`,
    verbose: `┌─ Account Registration\n│ Email: ${email}\n│ Timestamp: ${formatDateTime(
      new Date()
    )}`,
  }),

  // File Uploads
  fileUploaded: ({
    filename,
    size,
    type,
  }: {
    filename: string;
    size: number;
    type: string;
  }) => ({
    summary: `File uploaded`,
    verbose: `┌─ File Upload\n│ Filename: ${filename}\n│ Size: ${(
      size /
      1024 /
      1024
    ).toFixed(2)} MB\n│ Type: ${type}\n│ Timestamp: ${formatDateTime(
      new Date()
    )}`,
  }),

  // Event Management
  eventCreated: ({
    name,
    data,
  }: {
    name: string;
    data: Record<string, unknown>;
  }) => ({
    summary: `Event created`,
    verbose: `┌─ New Event\n│ Name: "${name}"\n│\n${formatDataForUser(data)}`,
  }),

  eventUpdated: ({
    name,
    before,
    after,
  }: {
    name: string;
    before: Record<string, unknown>;
    after: Record<string, unknown>;
  }) => ({
    summary: `Event updated`,
    verbose: `┌─ Event Modified\n│ Name: "${name}"\n│\n${diffObjects(
      before,
      after
    )}`,
  }),

  eventDeleted: ({
    name,
    data,
  }: {
    name: string;
    data: Record<string, unknown>;
  }) => ({
    summary: `Event deleted`,
    verbose: `┌─ Event Removed\n│ Name: "${name}"\n│\n└─ Deleted Data:\n${formatDataForUser(
      data
    )}`,
  }),

  // Event Image Management
  eventImagesUploaded: ({
    eventName,
    imageCount,
    data,
  }: {
    eventName: string;
    imageCount: number;
    data: Record<string, unknown>;
  }) => ({
    summary: `Event images uploaded`,
    verbose: `┌─ Images Uploaded to Event\n│ Event: "${eventName}"\n│ Count: ${imageCount} image${
      imageCount > 1 ? "s" : ""
    }\n│\n${formatDataForUser(data)}`,
  }),

  eventImageDeleted: ({
    eventName,
    imageName,
    data,
  }: {
    eventName: string;
    imageName: string;
    data: Record<string, unknown>;
  }) => ({
    summary: `Event image deleted`,
    verbose: `┌─ Image Removed from Event\n│ Event: "${eventName}"\n│ Image: "${imageName}"\n│\n${formatDataForUser(
      data
    )}`,
  }),
} as const;
