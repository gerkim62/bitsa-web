"use client";

import {
	Credenza,
	CredenzaBody,
	CredenzaContent,
	CredenzaDescription,
	CredenzaHeader,
	CredenzaTitle,
	CredenzaTrigger,
} from "@/components/credenza";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, Clock, Images } from "lucide-react";
import type { Event } from "@/features/admin/schemas/event";
import { format } from "date-fns";
import Link from "next/link";

interface EventDetailModalProps {
	event: Event;
	children: React.ReactNode;
}

export function EventDetailModal({ event, children }: EventDetailModalProps) {
	const eventDate = new Date(event.date);
	const isUpcoming = eventDate >= new Date();
	const formattedDate = format(eventDate, "EEEE, MMMM dd, yyyy");
	const formattedTime = format(eventDate, "h:mm a");

	return (
		<Credenza>
			<CredenzaTrigger asChild>
				{children}
			</CredenzaTrigger>
			
			<CredenzaContent className="max-w-3xl max-h-[90vh] flex flex-col">
				<CredenzaHeader>
					<CredenzaTitle className="text-2xl font-bold leading-tight pr-8">
						{event.name}
					</CredenzaTitle>
					<CredenzaDescription className="text-base text-muted-foreground">
						Event Details
					</CredenzaDescription>
				</CredenzaHeader>

				<CredenzaBody className="space-y-6 overflow-y-auto flex-1 pb-4 md:pb-0">
					{/* Status Badge */}
					<div>
						<Badge variant={isUpcoming ? "default" : "secondary"} className="font-medium">
							{isUpcoming ? "Upcoming Event" : "Past Event"}
						</Badge>
					</div>

					{/* Event Details Grid */}
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
						<div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 border border-border">
							<div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 shrink-0">
								<Calendar className="w-5 h-5 text-primary" />
							</div>
							<div className="flex flex-col">
								<span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Date</span>
								<span className="text-sm font-semibold text-foreground mt-1">{formattedDate}</span>
							</div>
						</div>

						<div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 border border-border">
							<div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 shrink-0">
								<Clock className="w-5 h-5 text-primary" />
							</div>
							<div className="flex flex-col">
								<span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Time</span>
								<span className="text-sm font-semibold text-foreground mt-1">{formattedTime}</span>
							</div>
						</div>

						{event.attendeesCount && (
							<div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 border border-border">
							<div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 shrink-0">
									<Users className="w-5 h-5 text-primary" />
								</div>
								<div className="flex flex-col">
									<span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Attendees</span>
									<span className="text-sm font-semibold text-foreground mt-1">{event.attendeesCount} people</span>
								</div>
							</div>
						)}

						<div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 border border-border">
							<div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 shrink-0">
								<Images className="w-5 h-5 text-primary" />
							</div>
							<div className="flex flex-col">
								<span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Images</span>
								<span className="text-sm font-semibold text-foreground mt-1">{event.images.length} {event.images.length === 1 ? 'image' : 'images'}</span>
							</div>
						</div>
					</div>

					{/* Description */}
					{event.description && (
						<div className="space-y-2">
							<h3 className="text-lg font-semibold text-foreground">About This Event</h3>
							<p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
								{event.description}
							</p>
						</div>
					)}

					{/* Gallery Link */}
					<div className="pt-4 border-t border-border">
						<Link
							href={`/gallery?q=${encodeURIComponent(event.name)}`}
							className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg transition-colors duration-200"
						>
							<Images className="w-4 h-4" />
							<span className="font-medium">View Event Gallery</span>
						</Link>
					</div>
				</CredenzaBody>
			</CredenzaContent>
		</Credenza>
	);
}