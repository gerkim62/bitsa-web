import {
  createSearchParamsCache,
  parseAsString,
} from "nuqs/server";

export const adminImagesSearchParamsCache = createSearchParamsCache({
  event: parseAsString.withDefault(""),
  q: parseAsString.withDefault(""),
});