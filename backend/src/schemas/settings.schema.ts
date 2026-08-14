import { z } from "zod";

export const updateSettingsSchema = z.object({
  body: z.object({
    clinicName: z.string().min(1, "Required").optional(),
    managerName: z.string().min(1, "Required").optional(),
    phone: z.string().optional(),
    email: z.string().email("Invalid email").optional(),
    address: z.string().optional(),
    logoPath: z.string().nullable().optional(),
    theme: z.enum(["light", "dark", "system"]).optional(),
    language: z.string().min(1, "Required").optional(),
  }),
});

export type UpdateSettingsInput = z.infer<typeof updateSettingsSchema>["body"];
