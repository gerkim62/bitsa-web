import { z } from "zod";

export const eventSchema = z.object({
	id: z.number(),
	title: z.string(),
	date: z.string(),
	attendees: z.number(),
	photos: z.array(z.string().url()),
});

export type Event = z.infer<typeof eventSchema>;
