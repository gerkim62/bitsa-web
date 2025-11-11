import { z } from "zod";

export const eventFiltersSchema = z.object({
  q: z.string().default(""),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  type: z.enum(["upcoming", "past", "all"]).default("all"),
});

export type EventFilters = z.infer<typeof eventFiltersSchema>;
