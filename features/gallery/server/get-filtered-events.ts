import type { GalleryFilters } from "../schemas/gallery-filters";
import {
  mockEvents,
  filterEventsByDate,
  filterEventsBySearch,
} from "./get-events";
import { createPaginationMeta } from "@/shared/pagination/utils";

export async function getFilteredEvents(filters: GalleryFilters) {
  // Simulate async operation - replace with actual DB call later
  await new Promise<void>((resolve) => {
    setTimeout(() => resolve(), 0);
  });

  let events = mockEvents;

  // Apply search filter
  events = filterEventsBySearch(events, filters.q);

  // Apply date filter
  events = filterEventsByDate(events, filters.dateFrom, filters.dateTo);

  // Calculate pagination
  const totalCount = events.length;
  const offset = (filters.page - 1) * filters.limit;
  const paginatedEvents = events.slice(offset, offset + filters.limit);

  const paginationMeta = createPaginationMeta({
    page: filters.page,
    limit: filters.limit,
    total: totalCount,
  });

  return {
    events: paginatedEvents,
    meta: paginationMeta,
  };
}
