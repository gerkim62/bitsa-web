import { z } from "zod";

export const eventSchema = z.object({
	id: z.number(),
	name: z.string(),
	description: z.string().nullable(),
	date: z.date(),
	attendeesCount: z.number().nullable(),
	images: z.array(
		z.object({
			id: z.number(),
			url: z.string().url(),
		})
	),
});

export type Event = z.infer<typeof eventSchema>;
