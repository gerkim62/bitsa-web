import SearchInput from "@/shared/search/component";
import { GalleryDateFilter } from "./gallery-date-filter";

export function GalleryHeader() {
	return (
		<div className="bg-card border-b border-border shadow-sm">
			<div className="max-w-7xl mx-auto px-4 py-12">
				<div className="text-center space-y-4 mb-8">
					<h1 className="text-4xl font-bold text-foreground">BITSA Gallery</h1>
					<p className="text-muted-foreground text-lg max-w-2xl mx-auto">
						Professional event photography capturing moments that inspire
						innovation and collaboration
					</p>
				</div>

				{/* Search and Filter Controls */}
				<div className="flex flex-col sm:flex-row gap-4 items-center justify-center max-w-2xl mx-auto">
					<SearchInput placeholder="Search events..." />
					<GalleryDateFilter />
				</div>
			</div>
		</div>
	);
}
