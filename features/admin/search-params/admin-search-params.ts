import { parseAsStringEnum } from "nuqs";

export const adminTabParser = parseAsStringEnum([
  "overview",
  "users",
  "articles",
  "events",
  "announcements",
  "leadership",
  "contact",
]).withDefault("overview");
