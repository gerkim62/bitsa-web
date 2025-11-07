import { z } from "zod";

export const updateNameSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name is too long"),
});

export type UpdateNameInput = z.infer<typeof updateNameSchema>;
