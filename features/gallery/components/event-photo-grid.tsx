"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Calendar, Users, Image as ImageIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { Event } from "../schemas/event";

interface EventPhotoGridProps {
	event: Event;
}

export function EventPhotoGrid({ event }: EventPhotoGridProps) {
	const [selectedImage, setSelectedImage] = useState<{
		photoIndex: number;
	} | null>(null);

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
			<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
				{event.photos.map((photo, photoIndex) => (
					<Card
						key={photoIndex}
						className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-card"
						onClick={() => {
							openLightbox(photoIndex);
						}}
					>
						<CardContent className="p-0 relative">
							<div className="aspect-square overflow-hidden bg-muted">
								<img
									src={photo}
									alt={`${event.title} - Photo ${photoIndex + 1}`}
									className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
								/>
								<div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

								{/* Photo Number Overlay */}
								<div className="absolute bottom-2 right-2 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">
									{photoIndex + 1} / {event.photos.length}
								</div>
							</div>
						</CardContent>
					</Card>
				))}
			</div>

			{/* Lightbox */}
			{selectedImage && (
				<div
					className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
					onClick={closeLightbox}
				>
					<button
						onClick={closeLightbox}
						className="absolute top-4 right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-50"
					>
						<X className="w-6 h-6" />
					</button>

					<button
						type="button"
						onClick={(e) => {
							e.stopPropagation();
							navigateImage("prev");
						}}
						className="absolute left-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
						disabled={event.photos.length === 1}
					>
						<ChevronLeft className="w-6 h-6" />
					</button>

					<button
						type="button"
						onClick={(e) => {
							e.stopPropagation();
							navigateImage("next");
						}}
						className="absolute right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
						disabled={event.photos.length === 1}
					>
						<ChevronRight className="w-6 h-6" />
					</button>

					<div
						className="max-w-5xl w-full"
						onClick={(e) => {
							e.stopPropagation();
						}}
					>
						<img
							src={event.photos[selectedImage.photoIndex]}
							alt={`${event.title} - Photo ${selectedImage.photoIndex + 1}`}
							className="w-full h-auto max-h-[80vh] object-contain rounded-lg shadow-2xl"
						/>
						<div className="mt-6 text-center space-y-3">
							<h2 className="text-3xl font-bold text-white">{event.title}</h2>
							<div className="flex items-center justify-center gap-6 text-white/80">
								<div className="flex items-center gap-2">
									<Calendar className="w-5 h-5" />
									<span>{event.date}</span>
								</div>
								<div className="flex items-center gap-2">
									<Users className="w-5 h-5" />
									<span>{event.attendees} attendees</span>
								</div>
								<div className="flex items-center gap-2">
									<ImageIcon className="w-5 h-5" />
									<span>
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
