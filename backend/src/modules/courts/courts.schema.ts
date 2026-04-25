import { z } from "zod";

const courtFieldsSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(50, "Name must be at most 50 characters"),
  phone_number: z
    .string()
    .trim()
    .min(1, "Phone number is required")
    .max(15, "Phone number must be at most 15 characters"),
  address: z
    .string()
    .trim()
    .min(1, "Address is required")
    .max(100, "Address must be at most 100 characters"),
  rate: z.coerce
    .number({ message: "Rate must be a number" })
    .nonnegative("Rate must be 0 or more")
    .max(9999.99, "Rate must be at most 9999.99"),
  book: z
    .union([z.boolean(), z.enum(["true", "false"]).transform((value) => value === "true")])
    .optional(),
});

export const courtInputSchema = courtFieldsSchema;

export const courtUpdateSchema = courtFieldsSchema.partial();
