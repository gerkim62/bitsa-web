import { z } from "zod";

export const eventSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  date: z.date(),
  attendeesCount: z.number().nullable(),
  bannerImage: z
    .object({
      id: z.number(),
      url: z.url(),
    })
    .nullable(),
  images: z.array(
    z.object({
      id: z.number(),
      url: z.url(),
    })
  ),
});

export type Event = z.infer<typeof eventSchema>;

export const createEventSchema = z.object({
  name: z.string().min(1, "Name is required").max(200, "Name is too long"),
  description: z.string().optional(),
  date: z.string().refine((val) => {
    // Empty string fails validation (required field)
    if (!val || val.trim() === "") return false;
    // Check if it matches complete datetime-local format: YYYY-MM-DDTHH:MM
    // Allow the complete format only
    return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(val);
  }, "Please select both date and time"),
  attendeesCount: z.union([z.number(), z.literal("")]).optional(),
  isFeatured: z.boolean(),
  bannerImage: z
    .object({
      url: z.url(),
      key: z.string(),
      size: z.number().int().positive(),
      name: z.string(),
    })
    .optional()
    .nullable(),
});

export type CreateEventInput = z.infer<typeof createEventSchema>;

export const updateEventSchema = z.object({
  id: z.number(),
  name: z.string().min(1, "Name is required").max(200, "Name is too long"),
  description: z.string().optional(),
  date: z.iso.datetime({ message: "Invalid date format" }),
  attendeesCount: z.coerce
    .number()
    .int()
    .min(0, "Attendees count must be positive")
    .optional(),
  isFeatured: z.coerce.boolean().default(false),
  bannerImage: z
    .object({
      url: z.url(),
      key: z.string(),
      size: z.number().int().positive(),
      name: z.string(),
    })
    .optional()
    .nullable(),
});

export type UpdateEventInput = z.infer<typeof updateEventSchema>;

export const deleteEventSchema = z.object({
  id: z.number(),
});

export type DeleteEventInput = z.infer<typeof deleteEventSchema>;
