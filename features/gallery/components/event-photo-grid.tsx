"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Calendar, Users, Image as ImageIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { GalleryEvent } from "../server/get-filtered-events";

interface EventPhotoGridProps {
	event: GalleryEvent;
}

export function EventPhotoGrid({ event }: EventPhotoGridProps) {
	const [selectedImage, setSelectedImage] = useState<{
		photoIndex: number;
	} | null>(null);

	const formatDate = (date: Date) => {
		return date.toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'short',
			day: 'numeric'
		});
	};

	const openLightbox = (photoIndex: number) => {
		setSelectedImage({ photoIndex });
	};

	const closeLightbox = () => {
		setSelectedImage(null);
	};

	const navigateImage = (direction: "next" | "prev") => {
		if (!selectedImage) return;

		const { photoIndex } = selectedImage;
		const newIndex =
			direction === "next"
				? (photoIndex + 1) % event.photos.length
				: (photoIndex - 1 + event.photos.length) % event.photos.length;

		setSelectedImage({ photoIndex: newIndex });
	};

	return (
		<>
			{event.photos.length === 0 ? (
				<div className="text-center py-16">
					<div className="mx-auto w-24 h-24 bg-muted/50 rounded-2xl flex items-center justify-center mb-6">
						<ImageIcon className="w-10 h-10 text-muted-foreground/50" />
					</div>
					<h3 className="text-xl font-semibold text-foreground mb-2">
						No photos yet
					</h3>
					<p className="text-muted-foreground max-w-sm mx-auto leading-relaxed">
						This event doesn&apos;t have any photos uploaded yet. Check back later for updates.
					</p>
				</div>
			) : (
					<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
						{event.photos.map((photo, photoIndex) => (
							<Card
								key={photoIndex}
								className="group cursor-pointer overflow-hidden border-border/50 shadow-md hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 hover:border-primary/30 bg-card p-0 rounded-xl"
								onClick={() => {
									openLightbox(photoIndex);
								}}
							>
								<CardContent className="p-0 relative h-full">
									<div className="aspect-square overflow-hidden bg-muted relative h-full">
										{/* Image */}
										<img
											src={photo}
											alt={`${event.title} - Photo ${photoIndex + 1}`}
											className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
										/>

									{/* Gradient overlay */}
									<div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

									{/* Photo Number Overlay with enhanced design */}
									<div className="absolute bottom-3 right-3 flex items-center gap-2 bg-background/95 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-semibold text-foreground shadow-lg border border-border/50 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-105">
										<div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
										<span>{photoIndex + 1} / {event.photos.length}</span>
									</div>

									{/* Top left corner accent */}
									<div className="absolute top-0 left-0 w-16 h-16 bg-linear-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-br-3xl" />

									{/* Bottom right corner accent */}
									<div className="absolute bottom-0 right-0 w-16 h-16 bg-linear-to-tl from-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-tl-3xl" />
								</div>
							</CardContent>
						</Card>
					))}
					</div>
			)}

			{/* Lightbox */}
			{selectedImage && (
				<div
					className="fixed inset-0 z-50 bg-black/96 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
					onClick={closeLightbox}
				>
					{/* Close button */}
					<button
						onClick={closeLightbox}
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
							navigateImage("prev");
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
							navigateImage("next");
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
			)}
		</>
	);
}
