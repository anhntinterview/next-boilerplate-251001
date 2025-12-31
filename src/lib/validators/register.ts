import { z } from "zod";

export const registerSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
  firstName: z.string().min(1),
  lastName: z.string().optional(),
  phone: z.string().optional(),
  userType: z.enum(["CUSTOMER", "LEAD"]),
});

export type RegisterInput = z.infer<typeof registerSchema>;
