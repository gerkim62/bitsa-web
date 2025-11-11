import { Search } from "lucide-react";
import type { Event } from "@/features/admin/schemas/event";
import { EventCard } from "./event-card";
import {
	Empty,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
	EmptyDescription,
} from "@/components/ui/empty";

interface EventsListProps {
	events: Event[];
	searchQuery?: string;
}

export function EventsList({ events, searchQuery }: EventsListProps) {
	if (events.length === 0) {
		return (
			<Empty>
				<EmptyHeader>
					<EmptyMedia variant="icon">
						<Search className="w-6 h-6" />
					</EmptyMedia>
					<EmptyTitle>
						{searchQuery ? "No events found" : "No events available"}
					</EmptyTitle>
					<EmptyDescription>
						{searchQuery
							? `No events match "${searchQuery}". Try a different search term.`
							: "Check back soon for upcoming events and activities."}
					</EmptyDescription>
				</EmptyHeader>
			</Empty>
		);
	}

	return (
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
			{events.map((event) => (
				<EventCard key={event.id} event={event} />
			))}
		</div>
	);
}
