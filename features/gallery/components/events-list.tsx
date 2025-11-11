import type { GalleryEvent } from "../server/get-filtered-events";
import { EventCard } from "./event-card";
import { Search } from "lucide-react";

interface EventsListProps {
	events: GalleryEvent[];
	searchQuery?: string;
}

export function EventsList({ events, searchQuery }: EventsListProps) {
	if (events.length === 0) {
		return (
			<div className="text-center py-20">
				<div className="mx-auto w-28 h-28 bg-linear-to-br from-primary/10 to-secondary/10 rounded-2xl flex items-center justify-center mb-8 shadow-lg animate-pulse">
					<Search className="w-10 h-10 text-primary" />
				</div>
				<h3 className="text-2xl font-bold text-foreground mb-3">
					{searchQuery
						? "No events found"
						: "No events available"}
				</h3>
				<p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
					{searchQuery
						? `We couldn't find any events matching "${searchQuery}". Try adjusting your search terms.`
						: "There are currently no events in our gallery. Check back later for new content."}
				</p>
				{searchQuery && (
					<div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground/70">
						<div className="h-px w-8 bg-border" />
						<span>Try using different keywords</span>
						<div className="h-px w-8 bg-border" />
					</div>
				)}
			</div>
		);
	}

	return (
		<div className="space-y-20">
			{events.map((event, eventIndex) => (
				<div key={event.id}>
					<EventCard event={event} />

					{/* Enhanced Divider */}
					{eventIndex < events.length - 1 && (
						<div className="pt-12 relative">
							<div className="absolute inset-0 flex items-center" aria-hidden="true">
								<div className="w-full h-px bg-linear-to-r from-transparent via-border to-transparent" />
							</div>
							<div className="relative flex justify-center">
								<span className="px-4 bg-background text-muted-foreground/50 text-xs font-medium">
									•••
								</span>
							</div>
						</div>
					)}
				</div>
			))}
		</div>
	);
}
