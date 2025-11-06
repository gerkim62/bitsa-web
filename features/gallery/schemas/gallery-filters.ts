import { z } from "zod";

export const galleryFiltersSchema = z.object({
  q: z.string().default(""),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(3),
});

export type GalleryFilters = z.infer<typeof galleryFiltersSchema>;
