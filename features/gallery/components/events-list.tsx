import type { Event } from "../schemas/event";
import { EventCard } from "./event-card";
import { Search, Calendar, ImageOff } from "lucide-react";

interface EventsListProps {
	events: Event[];
	searchQuery?: string;
	hasDateFilter?: boolean;
}

export function EventsList({ events, searchQuery, hasDateFilter }: EventsListProps) {
	if (events.length === 0) {
		return (
			<div className="text-center py-16">
				<div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
					{searchQuery ? (
						<Search className="w-8 h-8 text-muted-foreground" />
					) : hasDateFilter ? (
						<Calendar className="w-8 h-8 text-muted-foreground" />
					) : (
						<ImageOff className="w-8 h-8 text-muted-foreground" />
					)}
				</div>
				<h3 className="text-xl font-semibold text-foreground mb-2">
					{searchQuery
						? "No events found"
						: hasDateFilter
						? "No events in selected date range"
						: "No events available"}
				</h3>
				<p className="text-muted-foreground max-w-md mx-auto">
					{searchQuery
						? `We couldn't find any events matching "${searchQuery}". Try adjusting your search terms.`
						: hasDateFilter
						? "Try selecting a different date range or clearing the date filter to see all events."
						: "There are currently no events in our gallery. Check back later for new content."}
				</p>
			</div>
		);
	}

	return (
		<div className="space-y-16">
			{events.map((event, eventIndex) => (
				<div key={event.id}>
					<EventCard event={event} />

					{/* Divider */}
					{eventIndex < events.length - 1 && (
						<div className="pt-8">
							<div className="h-px bg-linear-to-r from-transparent via-border to-transparent" />
						</div>
					)}
				</div>
			))}
		</div>
	);
}
