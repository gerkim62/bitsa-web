import {
  createSearchParamsCache,
  parseAsInteger,
  parseAsString,
} from "nuqs/server";

export const gallerySearchParams = {
  q: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
  limit: parseAsInteger.withDefault(3),
};

export const gallerySearchParamsCache =
	createSearchParamsCache(gallerySearchParams);
