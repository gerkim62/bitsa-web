"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQueryState } from "nuqs";
import { gallerySearchParams } from "../search-params/gallery-search-params";
import { ITEMS_PER_PAGE } from "../schemas/gallery-filters";

interface GalleryPaginationProps {
	totalCount: number;
	currentPage: number;
	totalPages: number;
}

export function GalleryPagination({
	totalCount,
	currentPage,
	totalPages,
}: GalleryPaginationProps) {
	const [, setPage] = useQueryState("page", gallerySearchParams.page);

	const handlePageChange = (page: number) => {
		void setPage(page);
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	if (totalPages <= 1) return null;

	return (
		<div className="max-w-7xl mx-auto px-4 py-8">
			<div className="flex items-center justify-center gap-2">
				<Button
					variant="outline"
					size="sm"
					onClick={() => {
						handlePageChange(currentPage - 1);
					}}
					disabled={currentPage === 1}
					className="flex items-center gap-2"
				>
					<ChevronLeft className="w-4 h-4" />
					Previous
				</Button>

				<div className="flex items-center gap-1">
					{Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
						<Button
							key={page}
							variant={currentPage === page ? "default" : "outline"}
							size="sm"
							onClick={() => {
								handlePageChange(page);
							}}
							className="w-10 h-10"
						>
							{page}
						</Button>
					))}
				</div>

				<Button
					variant="outline"
					size="sm"
					onClick={() => {
						handlePageChange(currentPage + 1);
					}}
					disabled={currentPage === totalPages}
					className="flex items-center gap-2"
				>
					Next
					<ChevronRight className="w-4 h-4" />
				</Button>
			</div>

			<div className="text-center mt-4">
				<p className="text-sm text-muted-foreground">
					Showing {Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, totalCount)}{" "}
					to {Math.min(currentPage * ITEMS_PER_PAGE, totalCount)} of {totalCount}{" "}
					events
				</p>
			</div>
		</div>
	);
}
