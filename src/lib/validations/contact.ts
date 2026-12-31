import { z } from "zod";

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name (at least 2 characters)."),
  email: z
    .string()
    .trim()
    .email("Enter a valid work email address (e.g., name@company.com)."),
  countryCode: z
    .string()
    .trim()
    .min(1, "Select a country code."),
  phoneNumber: z
    .string()
    .trim().min(2, "Enter your Phone Number (at least digits).")
  ,
  company: z.string().trim().optional(),
  serviceScope: z
    .string()
    .min(1, "Select the primary area you need help with."),
  timeline: z.string().min(1, "Select your target timeline."),
  details: z
    .string()
    .trim()
    .min(20, "Share at least 20 characters about your project or goals."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
