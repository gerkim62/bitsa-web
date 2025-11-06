import type { Event } from "../schemas/event";
import { EventCard } from "./event-card";

interface EventsListProps {
	events: Event[];
}

export function EventsList({ events }: EventsListProps) {
	if (events.length === 0) {
		return (
			<div className="text-center py-12">
				<p className="text-muted-foreground text-lg">
					No events found matching your criteria.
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
