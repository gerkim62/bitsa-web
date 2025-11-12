import { Calendar, Users, Image as ImageIcon } from "lucide-react";
import type { GalleryEvent } from "../server/get-filtered-events";
import { EventPhotoGrid } from "./event-photo-grid";
import { formatDate } from "@/lib/formaters";

interface EventCardProps {
	event: GalleryEvent;
}

export function EventCard({ event }: EventCardProps) {
	return (
		<div className="space-y-4">
			{/* Event Header */}
			<div className="flex items-center justify-between flex-wrap gap-4">
				<div>
					<h2 className="text-3xl font-bold text-foreground mb-2">
						{event.title}
					</h2>
					<div className="flex flex-wrap items-center gap-0 sm:gap-4 text-muted-foreground">
						<div className="flex items-center gap-2">
							<Calendar className="w-4 h-4" />
							<span>{formatDate(event.date)}</span>
						</div>
						{event.attendees && (
							<div className="flex items-center gap-2">
								<Users className="w-4 h-4" />
								<span>{event.attendees} attendees</span>
							</div>
						)}
						<div className="flex items-center gap-2">
							<ImageIcon className="w-4 h-4" />
							<span>{event.photos.length} photos</span>
						</div>
					</div>
				</div>
			</div>

			{/* Photos Grid */}
			<EventPhotoGrid event={event} />
		</div>
	);
}
