import { z } from "zod";

export const galleryFiltersSchema = z.object({
	search: z.string().default(""),
	dateFilter: z
		.enum(["all", "last-month", "last-3-months", "last-6-months", "last-year"])
		.default("all"),
	page: z.coerce.number().int().positive().default(1),
});

export type GalleryFilters = z.infer<typeof galleryFiltersSchema>;

export const ITEMS_PER_PAGE = 3;
