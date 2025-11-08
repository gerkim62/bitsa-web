import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import type { EventFilters } from "../schemas/event-filters";
import type { PaginatedResponse } from "@/shared/pagination/schema";
import type { Event } from "../schemas/event";

export async function getFilteredEvents(
	filters: EventFilters
): Promise<PaginatedResponse<Event>> {
	return fetchFilteredEventsWithCaching(filters);
}

async function fetchFilteredEventsWithCaching(
	filters: EventFilters
): Promise<PaginatedResponse<Event>> {
	"use cache";

	const { q, page, limit, type } = filters;

	// Calculate offset
	const offset = (page - 1) * limit;

	// Build where clause
	const where = {
		AND: [
			// Search filter
			q
				? {
						OR: [
							{ name: { contains: q, mode: "insensitive" as const } },
							{ description: { contains: q, mode: "insensitive" as const } },
						],
				  }
				: {},
			// Type filter
			type === "upcoming"
				? { date: { gte: new Date() } }
				: type === "past"
				? { date: { lt: new Date() } }
				: {},
		],
	};

	// Enroll to caching for Event model
	enrollToCaching({ model: "Event" });

	// Fetch events with pagination
	const [events, total] = await Promise.all([
		prisma.event.findMany({
			where,
			include: {
				images: {
					select: {
						id: true,
						url: true,
					},
				},
			},
			orderBy: type === "upcoming" ? { date: "asc" } : { date: "desc" },
			skip: offset,
			take: limit,
		}),
		prisma.event.count({ where }),
	]);

	// Calculate pagination metadata
	const totalPages = Math.ceil(total / limit);

	return {
		data: events,
		meta: {
			page,
			limit,
			total,
			totalPages,
			hasNext: page < totalPages,
			hasPrev: page > 1,
		},
	};
}
