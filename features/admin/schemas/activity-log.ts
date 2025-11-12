import { z } from "zod";

export const ActivityLogFiltersSchema = z.object({
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
  actorId: z.string().optional(),
  summary: z.string().optional(),
});

export const ActivityLogPaginationSchema = z.object({
  page: z.number().int().min(1, "Page must be at least 1").catch(1),
  limit: z
    .number()
    .int()
    .min(1, "Limit must be at least 1")
    .max(100, "Limit cannot exceed 100")
    .catch(10),
});

export const GetActivityLogsSchema = ActivityLogFiltersSchema.extend(
  ActivityLogPaginationSchema.shape
).transform((data) => ({
  ...data,
  offset: (data.page - 1) * data.limit,
}));

export type ActivityLogFilters = z.infer<typeof ActivityLogFiltersSchema>;
export type GetActivityLogsInput = z.infer<typeof GetActivityLogsSchema>;