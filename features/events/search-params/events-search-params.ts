import {
  createSearchParamsCache,
  parseAsString,
  parseAsInteger,
  parseAsStringEnum,
} from "nuqs/server";

export const eventsSearchParamsCache = createSearchParamsCache({
  q: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
  limit: parseAsInteger.withDefault(10),
  type: parseAsStringEnum(["all", "upcoming", "past"]).withDefault("all"),
  sortBy: parseAsStringEnum(["date", "createdAt", "name"]).withDefault("date"),
  sortOrder: parseAsStringEnum(["asc", "desc"]).withDefault("asc"),
});
