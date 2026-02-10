import { z } from "zod";

export const leadSchema = z.object({
  fullName: z.string().min(2),
  phone: z.string().min(6),
  email: z.string().email().optional().or(z.literal("")),
  intent: z.enum(["buy", "sell", "rent"]),
  propertyType: z.enum(["residential", "commercial"]),
  budget: z.string().optional().or(z.literal("")),
  locality: z.string().optional().or(z.literal("")),
  message: z.string().optional().or(z.literal("")),
  source: z.string().optional().or(z.literal(""))
});

export type LeadInput = z.infer<typeof leadSchema>;
