import { z } from "zod";

const customerSchemaValidation = z.object({
  password: z.string().nonempty("Password is required").min(8),

  customer: z.object({
    fullName: z.string().min(1, "Full name is required"),
    email: z.email("Email is required"),
  }),
});

export const updateCustomerSchemaValidation = z.object({
  fullName: z.string().min(1, "Full name is required"),
  address: z.string().min(1, "Address is required"),
});

export const UserValidation = {
  customerSchemaValidation,
  updateCustomerSchemaValidation,
};
