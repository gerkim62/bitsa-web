import { z } from "zod";

export const createLeadershipSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(255, "Name must be less than 255 characters"),
  role: z
    .string()
    .min(1, "Role is required")
    .max(255, "Role must be less than 255 characters"),
  phone: z.string().optional(),
  email: z.email("Invalid email address").optional().or(z.literal("")),
  image: z.object({
    url: z.url(),
    key: z.string(),
    size: z.number(),
    name: z.string(),
  }).optional().nullable(),
  displayOrder: z
    .number()
    .int()
    .min(0, "Display order must be non-negative")
    .optional(),
});

export const editLeadershipSchema = z.object({
  id: z.number(),
  name: z
    .string()
    .min(1, "Name is required")
    .max(255, "Name must be less than 255 characters"),
  role: z
    .string()
    .min(1, "Role is required")
    .max(255, "Role must be less than 255 characters"),
  phone: z.string().optional(),
  email: z.email("Invalid email address").optional().or(z.literal("")),
  image: z.object({
    url: z.url(),
    key: z.string(),
    size: z.number(),
    name: z.string(),
  }).optional().nullable(),
  displayOrder: z
    .number()
    .int()
    .min(0, "Display order must be non-negative")
    .optional(),
});

export type CreateLeadershipInput = z.infer<typeof createLeadershipSchema>;
export type EditLeadershipInput = z.infer<typeof editLeadershipSchema>;