import { z } from "zod";

export const UpdateUserRoleSchema = z.object({
  userId: z.string().min(1, "User ID is required"),
  role: z.enum(["ADMIN", "REGULAR"], {
    message: "Role must be either ADMIN or REGULAR",
  }),
});

export type UpdateUserRoleInput = z.infer<typeof UpdateUserRoleSchema>;