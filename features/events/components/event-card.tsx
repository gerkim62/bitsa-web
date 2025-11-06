"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, Clock } from "lucide-react";
import type { Event } from "../schemas/event";
import { format } from "date-fns";
import Image from "next/image";

interface EventCardProps {
	event: Event;
}

export function EventCard({ event }: EventCardProps) {
	const eventDate = new Date(event.date);
	const isUpcoming = eventDate >= new Date();
	const formattedDate = format(eventDate, "MMM dd, yyyy");
	const formattedTime = format(eventDate, "h:mm a");

	return (
		<Card className="group relative bg-card backdrop-blur-sm rounded-3xl shadow-xl border hover:shadow-2xl transition-all duration-300 overflow-hidden">
			{/* Decorative gradient border effect */}
			<div className="absolute inset-0 rounded-3xl bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 -z-10" />

			{/* Event Image */}
			<div className="relative h-48 bg-muted overflow-hidden">
				{event.images[0] && /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(event.images[0].url) ? (
					<Image
						src={event.images[0].url}
						alt={event.name}
						fill
						className="object-cover group-hover:scale-105 transition-transform duration-300"
					/>
				) : (
					<div className="absolute inset-0 bg-linear-to-br from-primary/10 to-primary/30 flex items-center justify-center">
						<Calendar className="w-20 h-20 text-primary opacity-20" />
					</div>
				)}

				{/* Status Badge */}
				<div className="absolute top-4 right-4">
					<Badge
						variant={isUpcoming ? "default" : "secondary"}
						className="shadow-lg backdrop-blur-sm"
					>
						{isUpcoming ? "Upcoming" : "Past Event"}
					</Badge>
				</div>
			</div>

			<CardContent className="p-6 space-y-4">
				{/* Event Title */}
				<h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
					{event.name}
				</h3>

				{/* Event Description */}
				{event.description && (
					<p className="text-muted-foreground text-sm line-clamp-3">
						{event.description}
					</p>
				)}

				{/* Event Details */}
				<div className="space-y-2">
					<div className="flex items-center gap-2 text-muted-foreground text-sm">
						<Calendar className="w-4 h-4 text-primary" />
						<span>{formattedDate}</span>
					</div>
					<div className="flex items-center gap-2 text-muted-foreground text-sm">
						<Clock className="w-4 h-4 text-primary" />
						<span>{formattedTime}</span>
					</div>
					{event.attendeesCount && (
						<div className="flex items-center gap-2 text-muted-foreground text-sm">
							<Users className="w-4 h-4 text-primary" />
							<span>{event.attendeesCount} attendees</span>
						</div>
					)}
				</div>
			</CardContent>
		</Card>
	);
}
