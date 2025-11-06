"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useQueryState } from "nuqs";
import { gallerySearchParams } from "../search-params/gallery-search-params";

export function GallerySearchInput() {
	const [search, setSearch] = useQueryState(
		"search",
		gallerySearchParams.search
	);

	return (
		<div className="relative flex-1 w-full">
			<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
			<Input
				type="text"
				placeholder="Search events..."
				value={search}
				onChange={(e) => {
					void setSearch(e.target.value || null);
				}}
				className="pl-10"
			/>
		</div>
	);
}
