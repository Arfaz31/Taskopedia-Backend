import { z } from "zod";

const adminSchemaValidation = z.object({
  password: z.string().nonempty("Password is required").min(8),
  admin: z.object({
    fullName: z.string().min(1, "Full name is required"),
    email: z.email("Email is required"),
  }),
});

export const AdminValidation = {
  adminSchemaValidation,
};
