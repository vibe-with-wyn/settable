import { z } from "zod";

export const signUpSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(8, "Use at least 8 characters"),
  acceptPrivacy: z.boolean().refine((value) => value === true, {
    message: "Please accept the Privacy Policy to continue",
  }),
});

export type SignUpSchema = z.infer<typeof signUpSchema>;
