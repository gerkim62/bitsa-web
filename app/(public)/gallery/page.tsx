import { Suspense } from "react";
import { GalleryHeader } from "@/features/gallery/components/gallery-header";
import { EventsList } from "@/features/gallery/components/events-list";
import { GalleryPagination } from "@/features/gallery/components/gallery-pagination";
import { gallerySearchParamsCache } from "@/features/gallery/search-params/gallery-search-params";
import { getFilteredEvents } from "@/features/gallery/server/get-filtered-events";

interface GalleryPageProps {
	searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function GalleryPage({ searchParams }: GalleryPageProps) {
	const resolvedSearchParams = await searchParams;
	const filters = gallerySearchParamsCache.parse(resolvedSearchParams);

	const { events, totalCount, currentPage, totalPages } =
		await getFilteredEvents(filters);

	return (
		<div className="min-h-screen bg-background">
			<GalleryHeader />

			<div className="max-w-7xl mx-auto px-4 py-12">
				<Suspense
					fallback={
						<div className="text-center py-12">
							<p className="text-muted-foreground">Loading events...</p>
						</div>
					}
				>
					<EventsList events={events} />
				</Suspense>
			</div>

			<GalleryPagination
				totalCount={totalCount}
				currentPage={currentPage}
				totalPages={totalPages}
			/>
		</div>
	);
}