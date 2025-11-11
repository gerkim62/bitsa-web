"use client";

import { X, ChevronLeft, ChevronRight, Calendar, Users, Image as ImageIcon } from "lucide-react";
import type { GalleryEvent } from "../server/get-filtered-events";

interface EventLightboxProps {
	event: GalleryEvent;
	selectedImage: {
		photoIndex: number;
	} | null;
	onClose: () => void;
	onNavigate: (direction: "next" | "prev") => void;
}

export function EventLightbox({ event, selectedImage, onClose, onNavigate }: EventLightboxProps) {
	const formatDate = (date: Date) => {
		return date.toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'short',
			day: 'numeric'
		});
	};

	if (!selectedImage) return null;

	// Handle keyboard navigation
	const handleKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === 'ArrowLeft') {
			onNavigate("prev");
		} else if (e.key === 'ArrowRight') {
			onNavigate("next");
		} else if (e.key === 'Escape') {
			onClose();
		}
	};

	return (
		<div
			className="fixed inset-0 z-50 bg-background/96 backdrop-blur-md flex items-center justify-center"
			onClick={onClose}
			onKeyDown={handleKeyDown}
			tabIndex={0}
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
			{event.photos.length > 1 && (
				<button
					type="button"
					onClick={(e) => {
						e.stopPropagation();
						onNavigate("prev");
					}}
					className="absolute left-4 sm:left-8 p-3 sm:p-4 bg-secondary/10 hover:bg-secondary/20 rounded-full text-foreground transition-all hover:scale-110 z-40"
					aria-label="Previous photo"
				>
					<ChevronLeft className="w-6 h-6" />
				</button>
			)}

			{/* Next button */}
			{event.photos.length > 1 && (
				<button
					type="button"
					onClick={(e) => {
						e.stopPropagation();
						onNavigate("next");
					}}
					className="absolute right-4 sm:right-8 p-3 sm:p-4 bg-secondary/10 hover:bg-secondary/20 rounded-full text-foreground transition-all hover:scale-110 z-40"
					aria-label="Next photo"
				>
					<ChevronRight className="w-6 h-6" />
				</button>
			)}

			{/* Content container */}
			<div
				className="max-w-7xl w-full h-full px-4 sm:px-6 flex flex-col items-center justify-center gap-6 overflow-y-auto"
				onClick={(e) => {
					e.stopPropagation();
				}}
			>
				{/* Image container with max height for better viewport usage */}
				<div className="w-full flex justify-center flex-shrink-0">
					<img
						src={event.photos[selectedImage.photoIndex]}
						alt={`${event.title} - Photo ${selectedImage.photoIndex + 1}`}
						className="max-w-full max-h-[calc(100vh-200px)] object-contain shadow-2xl border border-border"
					/>
				</div>

				{/* Event details */}
				<div className="w-full max-w-3xl text-center space-y-4 bg-background/40 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-border">
					<h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground line-clamp-2">
						{event.title}
					</h2>
					<div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-muted-foreground text-xs sm:text-sm">
						<div className="flex items-center gap-2 bg-secondary/10 px-3 py-1.5 rounded-full">
							<Calendar className="w-4 h-4 flex-shrink-0" />
							<span className="whitespace-nowrap">{formatDate(event.date)}</span>
						</div>
						<div className="flex items-center gap-2 bg-secondary/10 px-3 py-1.5 rounded-full">
							<Users className="w-4 h-4 flex-shrink-0" />
							<span className="whitespace-nowrap">{event.attendees} attendees</span>
						</div>
						{event.photos.length > 1 && (
							<div className="flex items-center gap-2 bg-secondary/10 px-3 py-1.5 rounded-full border border-border">
								<ImageIcon className="w-4 h-4 flex-shrink-0" />
								<span className="font-medium whitespace-nowrap">
									{selectedImage.photoIndex + 1} / {event.photos.length}
								</span>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}