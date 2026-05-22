// schemas/authSchemas.ts
import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string( "Email is required")
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  password: z
    .string( "Password is required" )
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain at least one uppercase letter")
    .regex(/[0-9]/, "Must contain at least one number"),
});

export const signupSchema = loginSchema
  .extend({
    name: z
      .string( "Name is required")
      .min(2, "Name must be at least 2 characters")
      .max(50, "Name too long"),
    confirmPassword: z.string("Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type SignupFormValues = z.infer<typeof signupSchema>;