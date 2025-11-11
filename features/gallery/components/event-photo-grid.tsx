"use client";

import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { EventLightbox } from "./event-lightbox";
import type { GalleryEvent } from "../server/get-filtered-events";

interface EventPhotoGridProps {
	event: GalleryEvent;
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

			<EventLightbox
				event={event}
				selectedImage={selectedImage}
				onClose={closeLightbox}
				onNavigate={navigateImage}
			/>
		</>
	);
}
