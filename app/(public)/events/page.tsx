import { Suspense } from "react";
import { EventsHeader } from "@/features/events/components/events-header";
import { EventsList } from "@/features/events/components/events-list";
import Pagination from "@/shared/pagination/component";
import { eventsSearchParamsCache } from "@/features/events/search-params/events-search-params";
import { getFilteredEvents } from "@/features/events/server/get-filtered-events";
import { eventFiltersSchema } from "@/features/events/schemas/event-filters";
import EventFilters from "@/features/events/components/event-filters";

interface EventsPageProps {
	searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function EventsPage({ searchParams }: EventsPageProps) {
	const resolvedSearchParams = await searchParams;
	const parsedParams = eventsSearchParamsCache.parse(resolvedSearchParams);
	const filters = {
		q: parsedParams.q,
		page: parsedParams.page,
		limit: parsedParams.limit,
		type: eventFiltersSchema.shape.type.parse(parsedParams.type),
	};

	const result = await getFilteredEvents(filters);
	const events = result?.data?.success ? result.data.payload : [];
	const meta = result?.data?.success ? result.data.pagination : { page: 1, limit: 10, total: 0, totalPages: 0, hasNext: false, hasPrev: false };

	return (
		<div className="min-h-screen bg-background">
			<EventsHeader />

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				<EventFilters />
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
				<Suspense
					fallback={
						<div className="text-center py-20">
							<div className="mx-auto w-16 h-16 mb-6">
								<div className="w-full h-full border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
							</div>
							<p className="text-muted-foreground text-lg font-medium">
								Loading events...
							</p>
							<p className="text-muted-foreground/60 text-sm mt-2">
								Please wait while we fetch the latest events
							</p>
						</div>
					}
				>
					<EventsList events={events} searchQuery={filters.q} />
				</Suspense>
			</div>

			<div className="border-t border-border/50 bg-card/30 backdrop-blur-sm">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
					<Pagination {...meta} existingSearchParams={resolvedSearchParams} />
				</div>
			</div>
		</div>
	);
}
