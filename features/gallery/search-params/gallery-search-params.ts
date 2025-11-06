import {
	createSearchParamsCache,
	parseAsInteger,
	parseAsString,
	parseAsStringEnum,
} from "nuqs/server";
import { galleryFiltersSchema } from "../schemas/gallery-filters";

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
};

export const gallerySearchParamsCache =
	createSearchParamsCache(gallerySearchParams);
