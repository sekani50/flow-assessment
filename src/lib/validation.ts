import { z } from "zod";

// Auth form validation
export const signInSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const signUpSchema = z.object({
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name must be less than 100 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100, "Password must be less than 100 characters"),
});

// Reclaim claim form validation
export const reclaimClaimSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  screenshotFile: z
    .instanceof(File, { message: "Screenshot is required" })
    .refine((file) => file.size > 0, "Screenshot file cannot be empty")
    .refine(
      (file) => file.size <= 5 * 1024 * 1024,
      "Screenshot file size must be less than 5MB"
    )
    .refine(
      (file) => file.type.startsWith("image/"),
      "Screenshot must be an image file"
    ),
});

export type SignInFormData = z.infer<typeof signInSchema>;
export type SignUpFormData = z.infer<typeof signUpSchema>;
export type ReclaimClaimFormData = z.infer<typeof reclaimClaimSchema>;

