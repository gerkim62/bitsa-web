"use client";

import { Badge } from "@/components/ui/badge";
import { Users, Clock, ArrowRight, Image as ImageIcon, Images } from "lucide-react";
import type { Event } from "@/features/admin/schemas/event";
import { format } from "date-fns";
import Link from "next/link";
import { EventDetailModal } from "@/features/events/components/event-detail-modal";

interface EventCardProps {
	event: Event;
}

export function EventCard({ event }: EventCardProps) {
	const eventDate = new Date(event.date);
	const isUpcoming = eventDate >= new Date();
	const formattedTime = format(eventDate, "h:mm a");

	return (
		<EventDetailModal event={event}>
			<div className="group relative h-full cursor-pointer">
				{/* Subtle hover glow */}
				<div className="absolute -inset-px bg-linear-to-b from-primary/20 to-primary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

				{/* Main card */}
				<div className="relative h-full bg-card rounded-2xl overflow-hidden border border-border group-hover:border-primary/30 transition-colors duration-300 shadow-sm">

					{/* Image Section */}
					<div className="relative h-48 bg-muted overflow-hidden">
						{event.bannerImage ? (
							<>
								<img
									src={event.bannerImage.url}
									alt={event.name}
									className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
								/>
								<div className="absolute inset-0 bg-linear-to-t from-background/80 to-transparent" />
							</>
						) : (
							<div className="absolute inset-0 bg-muted flex items-center justify-center">
								<ImageIcon className="w-16 h-16 text-muted-foreground/20" />
							</div>
						)}

						{/* Status Badge */}
						<div className="absolute top-4 right-4">
							<Badge variant={isUpcoming ? "default" : "secondary"} className="font-medium">
								{isUpcoming ? "Upcoming" : "Past"}
							</Badge>
						</div>

						{/* Date Display */}
						<div className="absolute bottom-4 left-4">
							<div className="bg-background/95 backdrop-blur-sm rounded-lg px-3 py-2 border border-border shadow-sm">
								<div className="text-2xl font-bold text-primary leading-none">
									{format(eventDate, "dd")}
								</div>
								<div className="text-xs font-medium text-muted-foreground uppercase mt-0.5">
									{format(eventDate, "MMM")}
								</div>
							</div>
						</div>
					</div>

					{/* Content Section */}
					<div className="p-6 space-y-4">
						{/* Title */}
						<h3 className="text-xl font-semibold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors duration-300">
							{event.name}
						</h3>

						{/* Description */}
						{event.description && (
							<p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
								{event.description}
							</p>
						)}

						{/* Divider */}
						<div className="border-t border-border" />

						{/* Details */}
						<div className="space-y-2">
							<div className="flex items-center gap-2.5 text-sm text-muted-foreground">
								<div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10">
									<Clock className="w-4 h-4 text-primary" />
								</div>
								<span className="font-medium">{formattedTime}</span>
							</div>

							{event.attendeesCount && (
								<div className="flex items-center gap-2.5 text-sm text-muted-foreground">
									<div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10">
										<Users className="w-4 h-4 text-primary" />
									</div>
									<span className="font-medium">{event.attendeesCount} attendees</span>
								</div>
							)}

							<div className="flex items-center gap-2.5 text-sm text-muted-foreground">
								<div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10">
									<Images className="w-4 h-4 text-primary" />
								</div>
								<span className="font-medium">{event.images.length} {event.images.length === 1 ? 'image' : 'images'}</span>
							</div>
						</div>

						{/* View Details and Gallery Links */}
						<div className="pt-2 flex items-center justify-between">
							<div className="flex items-center gap-2 text-sm font-medium text-primary opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
								<span>View details</span>
								<ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-300" />
							</div>

							<Link
								href={`/gallery?q=${encodeURIComponent(event.name)}`}
								className="flex items-center gap-2 text-sm font-medium text-primary opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 hover:text-primary/80"
								onClick={(e) => e.stopPropagation()}
							>
								<Images className="w-4 h-4" />
								<span>Gallery</span>
							</Link>
						</div>
					</div>
				</div>
			</div>
		</EventDetailModal>
	);
}