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

export function filterEventsByDate(events: Event[], dateFilter: string): Event[] {
	if (dateFilter === "all") return events;

	const now = new Date();
	const filterDate = new Date();

	switch (dateFilter) {
		case "last-month":
			filterDate.setMonth(now.getMonth() - 1);
			break;
		case "last-3-months":
			filterDate.setMonth(now.getMonth() - 3);
			break;
		case "last-6-months":
			filterDate.setMonth(now.getMonth() - 6);
			break;
		case "last-year":
			filterDate.setFullYear(now.getFullYear() - 1);
			break;
		default:
			return events;
	}

	return events.filter((event) => {
		const eventDate = new Date(event.date);
		return eventDate >= filterDate;
	});
}

export function filterEventsBySearch(events: Event[], search: string): Event[] {
	if (!search) return events;
	
	const lowerSearch = search.toLowerCase();
	return events.filter((event) =>
		event.title.toLowerCase().includes(lowerSearch)
	);
}
