"use client";

import { Filter } from "lucide-react";
import { useQueryState } from "nuqs";
import { gallerySearchParams } from "../search-params/gallery-search-params";

export function GalleryDateFilter() {
	const [dateFilter, setDateFilter] = useQueryState(
		"dateFilter",
		gallerySearchParams.dateFilter
	);

	return (
		<div className="flex items-center gap-2">
			<Filter className="w-4 h-4 text-muted-foreground" />
			<select
				value={dateFilter}
				onChange={(e) => {
					void setDateFilter(
						e.target.value as
							| "all"
							| "last-month"
							| "last-3-months"
							| "last-6-months"
							| "last-year"
					);
				}}
				className="px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
			>
				<option value="all">All Dates</option>
				<option value="last-month">Last Month</option>
				<option value="last-3-months">Last 3 Months</option>
				<option value="last-6-months">Last 6 Months</option>
				<option value="last-year">Last Year</option>
			</select>
		</div>
	);
}
