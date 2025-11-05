import z from "zod";

export const SignupSchema = z
  .object({
    email: z.email("Invalid email address"),
    password: z.string().min(6, "Password must be 6 characters or longer"),
    confirmPassword: z.string().min(1, "Confirm Password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export type SignupData = z.infer<typeof SignupSchema>;
