
const tabs = [
  "overview",
  "users",
  "articles",
  "events",
  "images",
  "announcements",
  "leadership",
  "contact",
  "activity-logs",
] as const;

export type AdminTab = (typeof tabs)[number];

export const mutableTabs: string[] = [...tabs];
