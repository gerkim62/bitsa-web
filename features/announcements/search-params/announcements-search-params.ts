import {
  createSearchParamsCache,
  parseAsInteger,
} from "nuqs/server";

export const announcementsSearchParams = {
  page: parseAsInteger.withDefault(1),
  limit: parseAsInteger.withDefault(10),
};

export const announcementsSearchParamsCache =
	createSearchParamsCache(announcementsSearchParams);