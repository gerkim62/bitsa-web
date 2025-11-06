import { createSearchParamsCache, parseAsString, parseAsInteger } from "nuqs/server";

export const blogSearchParamsCache = createSearchParamsCache({
	q: parseAsString.withDefault(""),
	page: parseAsInteger.withDefault(1),
	limit: parseAsInteger.withDefault(12),
});
