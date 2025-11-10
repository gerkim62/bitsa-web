import {
  createSearchParamsCache,
  parseAsString,
  parseAsInteger,
  parseAsStringEnum,
} from "nuqs/server";

export const eventsSearchParamsCache = createSearchParamsCache({
  q: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
  limit: parseAsInteger.withDefault(12),
  type: parseAsStringEnum(["all", "upcoming", "past"]).withDefault("upcoming"),
  sortBy: parseAsStringEnum(["date", "createdAt", "name"]).withDefault("date"),
  sortOrder: parseAsStringEnum(["asc", "desc"]).withDefault("asc"),
});
