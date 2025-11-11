import { z } from "zod";

export const uploadEventImagesSchema = z.object({
  eventId: z.number().int().positive(),
  files: z
    .array(
      z.object({
        url: z.url(),
        key: z.string(),
        size: z.number().int().positive(),
        name: z.string(),
      })
    )
    .min(1),
});

export const deleteEventImageSchema = z.object({
  imageId: z.number().int().positive(),
});

export type UploadEventImagesInput = z.infer<typeof uploadEventImagesSchema>;
export type DeleteEventImageInput = z.infer<typeof deleteEventImageSchema>;