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

	return (
		<div
			className="fixed inset-0 z-50 bg-black/96 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
			onClick={onClose}
		>
			{/* Close button */}
			<button
				onClick={onClose}
				className="absolute top-4 right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all z-50 hover:scale-110 hover:rotate-90"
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
				className="absolute left-4 sm:left-8 p-3 sm:p-4 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:scale-110"
				disabled={event.photos.length === 1}
				aria-label="Previous photo"
			>
				<ChevronLeft className="w-6 h-6" />
			</button>

			{/* Next button */}
			<button
				type="button"
				onClick={(e) => {
					e.stopPropagation();
					onNavigate("next");
				}}
				className="absolute right-4 sm:right-8 p-3 sm:p-4 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:scale-110"
				disabled={event.photos.length === 1}
				aria-label="Next photo"
			>
				<ChevronRight className="w-6 h-6" />
			</button>

			{/* Image container */}
			<div
				className="max-w-6xl w-full"
				onClick={(e) => {
					e.stopPropagation();
				}}
			>
				<img
					src={event.photos[selectedImage.photoIndex]}
					alt={`${event.title} - Photo ${selectedImage.photoIndex + 1}`}
					className="w-full h-auto max-h-[75vh] object-contain rounded-xl shadow-2xl border border-white/10"
				/>
				<div className="mt-6 sm:mt-8 text-center space-y-4 bg-black/40 backdrop-blur-sm rounded-xl p-6 border border-white/10">
					<h2 className="text-2xl sm:text-3xl font-bold text-white">{event.title}</h2>
					<div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-white/80 text-sm sm:text-base">
						<div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full">
							<Calendar className="w-4 h-4" />
							<span>{formatDate(event.date)}</span>
						</div>
						<div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full">
							<Users className="w-4 h-4" />
							<span>{event.attendees} attendees</span>
						</div>
						<div className="flex items-center gap-2 bg-primary/20 px-3 py-1.5 rounded-full border border-primary/30">
							<ImageIcon className="w-4 h-4 text-primary" />
							<span className="text-white font-medium">
								Photo {selectedImage.photoIndex + 1} of {event.photos.length}
							</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}