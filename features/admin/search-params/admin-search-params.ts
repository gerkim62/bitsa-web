
const tabs = [
  "overview",
  "users",
  "articles",
  "events",
  "announcements",
  "leadership",
  "contact",
  "activity-logs",
] as const;

export type AdminTab = (typeof tabs)[number];

export const mutableTabs: string[] = [...tabs];
