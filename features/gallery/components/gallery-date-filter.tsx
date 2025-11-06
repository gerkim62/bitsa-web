"use client";

import { useQueryState } from "nuqs";
import { gallerySearchParams } from "../search-params/gallery-search-params";
import { DatePickerWithRange } from "./date-picker-with-range";

export function GalleryDateFilter() {
	const [dateFrom, setDateFrom] = useQueryState(
		"dateFrom",
		gallerySearchParams.dateFrom
	);
	const [dateTo, setDateTo] = useQueryState(
		"dateTo",
		gallerySearchParams.dateTo
	);

	const handleDateFromChange = (date: Date | undefined) => {
		void setDateFrom(date ? date.toISOString().split('T')[0] : null);
	};

	const handleDateToChange = (date: Date | undefined) => {
		void setDateTo(date ? date.toISOString().split('T')[0] : null);
	};

	return (
		<DatePickerWithRange
			dateFrom={dateFrom ? new Date(dateFrom) : undefined}
			dateTo={dateTo ? new Date(dateTo) : undefined}
			onDateFromChange={handleDateFromChange}
			onDateToChange={handleDateToChange}
		/>
	);
}
