import type { GalleryFilters } from "../schemas/gallery-filters";
import { ITEMS_PER_PAGE } from "../schemas/gallery-filters";
import {
	mockEvents,
	filterEventsByDate,
	filterEventsBySearch,
} from "./get-events";

export async function getFilteredEvents(filters: GalleryFilters) {
	// Simulate async operation - replace with actual DB call later
	await new Promise((resolve) => setTimeout(resolve, 0));

	let events = mockEvents;

	// Apply search filter
	events = filterEventsBySearch(events, filters.search);

	// Apply date filter
	events = filterEventsByDate(events, filters.dateFilter);

	// Calculate pagination
	const totalCount = events.length;
	const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);
	const currentPage = Math.min(filters.page, totalPages || 1);
	const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
	const paginatedEvents = events.slice(startIndex, startIndex + ITEMS_PER_PAGE);

	return {
		events: paginatedEvents,
		totalCount,
		totalPages,
		currentPage,
		hasNextPage: currentPage < totalPages,
		hasPreviousPage: currentPage > 1,
	};
}
