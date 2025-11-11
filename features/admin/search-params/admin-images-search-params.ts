import {
  createSearchParamsCache,
  parseAsString,
} from "nuqs/server";

export const adminImagesSearchParamsCache = createSearchParamsCache({
  eventId: parseAsString.withDefault(""),
});