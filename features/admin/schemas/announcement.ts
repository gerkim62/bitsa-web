import { z } from "zod";

export const createAnnouncementSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title must be less than 255 characters"),
  content: z.string().min(1, "Content is required"),
});

export const editAnnouncementSchema = z.object({
  id: z.number(),
  title: z.string().min(1, "Title is required").max(255, "Title must be less than 255 characters"),
  content: z.string().min(1, "Content is required"),
});

export type CreateAnnouncementInput = z.infer<typeof createAnnouncementSchema>;
export type EditAnnouncementInput = z.infer<typeof editAnnouncementSchema>;