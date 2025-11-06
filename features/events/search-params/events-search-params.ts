import { createSearchParamsCache, parseAsString, parseAsInteger } from "nuqs/server";

export const eventsSearchParamsCache = createSearchParamsCache({
	q: parseAsString.withDefault(""),
	page: parseAsInteger.withDefault(1),
	limit: parseAsInteger.withDefault(12),
	type: parseAsString.withDefault("upcoming"),
});
