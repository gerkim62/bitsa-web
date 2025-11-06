import {
  createSearchParamsCache,
  parseAsInteger,
  parseAsString,
  parseAsStringEnum,
} from "nuqs/server";

export const gallerySearchParams = {
  search: parseAsString.withDefault(""),
  dateFilter: parseAsStringEnum([
    "all",
    "last-month",
    "last-3-months",
    "last-6-months",
    "last-year",
  ] as const).withDefault("all"),
  page: parseAsInteger.withDefault(1),
  limit: parseAsInteger.withDefault(3),
};

export const gallerySearchParamsCache =
	createSearchParamsCache(gallerySearchParams);
