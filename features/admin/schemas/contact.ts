import { z } from "zod";

export const updateContactSchema = z.object({
  officialEmail: z
    .email("Invalid email address")
    .min(1, "Official email is required"),
  supportEmail: z
    .email("Invalid email address")
    .min(1, "Support email is required"),
  supportPhone: z.string().optional(),
  officeHours: z.string().optional(),
});

export type UpdateContactInput = z.infer<typeof updateContactSchema>;