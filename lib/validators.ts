import { z } from "zod";

export const createAlertInputSchema = z.object({
  label: z.string().trim().min(2).max(40),
  symbol: z.string().trim().min(1).max(20).default("AU99.99"),
  direction: z.enum(["above", "below"]),
  threshold: z.number().positive(),
  isEnabled: z.boolean().optional().default(true)
});

export const patchAlertInputSchema = z.object({
  label: z.string().trim().min(2).max(40).optional(),
  direction: z.enum(["above", "below"]).optional(),
  threshold: z.number().positive().optional(),
  isEnabled: z.boolean().optional()
});
