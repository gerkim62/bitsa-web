import { createSearchParamsCache, parseAsInteger, parseAsStringEnum } from "nuqs/server";

export const articlesAdminSearchParamsCache = createSearchParamsCache({
  status: parseAsStringEnum(["all", "PUBLISHED", "PENDING_REVIEW", "REJECTED"]).withDefault("all"),
  page: parseAsInteger.withDefault(1),
  limit: parseAsInteger.withDefault(10),
  sortBy: parseAsStringEnum(["createdAt", "updatedAt", "title", "status"]).withDefault("createdAt"),
  sortOrder: parseAsStringEnum(["asc", "desc"]).withDefault("desc"),
});