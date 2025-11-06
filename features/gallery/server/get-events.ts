import type { Event } from "../schemas/event";

// Mock data - Replace with actual database calls later
export const mockEvents: Event[] = [
	{
		id: 1,
		title: "Tech Workshop 2024",
		date: "2024-10-15",
		attendees: 45,
		photos: [
			"https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
			"https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800",
			"https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800",
			"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800",
		],
	},
	{
		id: 2,
		title: "AI Summit 2024",
		date: "2024-08-10",
		attendees: 120,
		photos: [
			"https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800",
			"https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800",
			"https://images.unsplash.com/photo-1528605105345-5344ea20e269?w=800",
		],
	},
	{
		id: 3,
		title: "Coding Bootcamp",
		date: "2024-09-20",
		attendees: 60,
		photos: [
			"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800",
			"https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800",
			"https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
			"https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800",
			"https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800",
		],
	},
	{
		id: 4,
		title: "Team Building Day",
		date: "2024-07-25",
		attendees: 35,
		photos: [
			"https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800",
			"https://images.unsplash.com/photo-1528605105345-5344ea20e269?w=800",
		],
	},
	{
		id: 5,
		title: "Hackathon Finals",
		date: "2024-05-30",
		attendees: 80,
		photos: [
			"https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800",
			"https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800",
			"https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
		],
	},
	{
		id: 6,
		title: "Python Workshop",
		date: "2024-06-12",
		attendees: 50,
		photos: [
			"https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800",
			"https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800",
		],
	},
];

export function filterEventsByDate(events: Event[], dateFrom?: string, dateTo?: string): Event[] {
	if (!dateFrom && !dateTo) return events;

	return events.filter((event) => {
		const eventDate = new Date(event.date);

		if (dateFrom) {
			const fromDate = new Date(dateFrom);
			if (eventDate < fromDate) return false;
		}

		if (dateTo) {
			const toDate = new Date(dateTo);
			// Set to end of day for inclusive filtering
			toDate.setHours(23, 59, 59, 999);
			if (eventDate > toDate) return false;
		}

		return true;
	});
}

export function filterEventsBySearch(events: Event[], search: string): Event[] {
	if (!search) return events;
	
	const lowerSearch = search.toLowerCase();
	return events.filter((event) =>
		event.title.toLowerCase().includes(lowerSearch)
	);
}
