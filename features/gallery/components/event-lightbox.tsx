"use client";

import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Calendar, Users, Image as ImageIcon } from "lucide-react";
import type { GalleryEvent } from "../server/get-filtered-events";
import { formatDate } from "@/lib/formaters";

interface EventLightboxProps {
	event: GalleryEvent;
	selectedImage: {
		photoIndex: number;
	} | null;
	onClose: () => void;
	onNavigate: (direction: "next" | "prev") => void;
}

export function EventLightbox({ event, selectedImage, onClose, onNavigate }: EventLightboxProps) {
	// Handle keyboard navigation globally
	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if (!selectedImage) return;

			if (e.key === 'ArrowLeft') {
				e.preventDefault();
				if (selectedImage.photoIndex > 0) {
					onNavigate("prev");
				}
			} else if (e.key === 'ArrowRight') {
				e.preventDefault();
				if (selectedImage.photoIndex < event.photos.length - 1) {
					onNavigate("next");
				}
			} else if (e.key === 'Escape') {
				e.preventDefault();
				onClose();
			}
		};

		window.addEventListener('keydown', handleKeyDown);
		return () => {
			window.removeEventListener('keydown', handleKeyDown);
		};
	}, [onNavigate, onClose, selectedImage, event.photos.length]);

	if (!selectedImage) return null;

	return (
		<div
			className="fixed inset-0 z-50 bg-background/96 backdrop-blur-md flex items-center justify-center"
			onClick={onClose}
		>
			{/* Close button */}
			<button
				onClick={(e) => {
					e.stopPropagation();
					onClose();
				}}
				className="absolute top-4 right-4 p-3 bg-secondary/10 hover:bg-secondary/20 rounded-full text-foreground transition-all z-50 hover:scale-110 hover:rotate-90"
				aria-label="Close lightbox"
			>
				<X className="w-6 h-6" />
			</button>

			{/* Previous button */}
			<button
				type="button"
				onClick={(e) => {
					e.stopPropagation();
					onNavigate("prev");
				}}
				disabled={selectedImage.photoIndex === 0}
				className="absolute left-4 sm:left-8 p-3 sm:p-4 bg-background/50 hover:bg-background/70 rounded-full text-white transition-all hover:scale-110 z-40 border-2 border-white/30 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:bg-background/50"
				aria-label="Previous photo"
			>
				<ChevronLeft className="w-6 h-6 drop-shadow-lg" />
			</button>

			{/* Next button */}
			<button
				type="button"
				onClick={(e) => {
					e.stopPropagation();
					onNavigate("next");
				}}
				disabled={selectedImage.photoIndex === event.photos.length - 1}
				className="absolute right-4 sm:right-8 p-3 sm:p-4 bg-background/50 hover:bg-background/70 rounded-full text-white transition-all hover:scale-110 z-40 border-2 border-white/30 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:bg-background/50"
				aria-label="Next photo"
			>
				<ChevronRight className="w-6 h-6 drop-shadow-lg" />
			</button>

			{/* Content container */}
			<div
				className="max-w-7xl w-full h-full px-4 sm:px-6 flex flex-col items-center justify-center gap-3 overflow-y-auto"
			>
				{/* Image container with max height for better viewport usage */}
				<div className="w-full flex justify-center shrink-0">
					<img
						src={event.photos[selectedImage.photoIndex]}
						alt={`${event.title} - Photo ${selectedImage.photoIndex + 1}`}
						className="max-w-full max-h-[calc(100vh-120px)] object-contain shadow-2xl border border-border cursor-default"
						onClick={(e) => {
							e.stopPropagation();
						}}
					/>
				</div>

				{/* Event details - compact version */}
				<div className="w-full max-w-3xl text-center bg-background/40 backdrop-blur-sm rounded-lg px-4 py-2 border border-border">
					<h2 className="text-sm sm:text-base font-semibold text-foreground truncate mb-1">
						{event.title}
					</h2>
					<div className="flex flex-wrap items-center justify-center gap-2 text-muted-foreground text-xs">
						<div className="flex items-center gap-1.5">
							<Calendar className="w-3 h-3 shrink-0" />
							<span className="whitespace-nowrap">{formatDate(event.date)}</span>
						</div>
						<span className="text-muted-foreground/40">•</span>
						{event.attendees && (
							<>
								<div className="flex items-center gap-1.5">
									<Users className="w-3 h-3 shrink-0" />
									<span className="whitespace-nowrap">{event.attendees} attendees</span>
								</div>
								<span className="text-muted-foreground/40">•</span>
							</>
						)}
						<div className="flex items-center gap-1.5">
							<ImageIcon className="w-3 h-3 shrink-0" />
							<span className="font-medium whitespace-nowrap">
								{selectedImage.photoIndex + 1} / {event.photos.length}
							</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}