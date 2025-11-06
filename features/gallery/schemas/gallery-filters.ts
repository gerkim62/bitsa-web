import { z } from "zod";

export const galleryFiltersSchema = z.object({
  search: z.string().default(""),
  dateFilter: z
    .enum(["all", "last-month", "last-3-months", "last-6-months", "last-year"])
    .default("all"),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(3),
});

export type GalleryFilters = z.infer<typeof galleryFiltersSchema>;
