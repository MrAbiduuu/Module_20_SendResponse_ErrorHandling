import z from "zod";

export const createUserSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Name is required" })
    .max(255, { message: "Name cannot exceed 255 characters" }),

  age: z
    .int({ message: "Age must be an integer" })
    .min(0, { message: "Age cannot be negative" }),

  email: z
    .email({ message: "Please provide a valid email address" })
    .max(255, { message: "Email cannot exceed 255 characters" })
    .toLowerCase(),
});

export const updateUserSchema = createUserSchema
  .exactPartial()
  .refine((data) => Object.keys(data).length > 0, {
    error: "Send at least one field to update",
  });

export type CreateUserInputType = z.infer<typeof createUserSchema>;
export type UpdateUserInputType = z.infer<typeof updateUserSchema>;
