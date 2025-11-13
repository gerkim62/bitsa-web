import {
  createSearchParamsCache,
  parseAsInteger,
} from "nuqs/server";

export const contactSearchParams = {
  page: parseAsInteger.withDefault(1),
  limit: parseAsInteger.withDefault(10),
};

export const contactSearchParamsCache =
	createSearchParamsCache(contactSearchParams);