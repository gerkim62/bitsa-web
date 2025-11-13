import { z } from "zod";

export const loginNotificationSchema = z.object({
  userId: z.string(),
  ipAddress: z.string(),
  userAgent: z.string(),
  location: z.string().optional(),
  device: z.string(),
  browser: z.string(),
  os: z.string(),
});

export type LoginNotificationData = z.infer<typeof loginNotificationSchema>;