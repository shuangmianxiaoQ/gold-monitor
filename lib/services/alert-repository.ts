import { z } from "zod";
import { hasUsableDb } from "@/lib/config";
import { prisma } from "@/lib/prisma";
import { sampleAlerts } from "@/lib/sample-data";
import type { AlertRule } from "@/lib/types";

const createAlertSchema = z.object({
  label: z.string().trim().min(2).max(40),
  symbol: z.string().trim().min(1).max(20).default("AU99.99"),
  direction: z.enum(["above", "below"]),
  threshold: z.number().positive(),
  isEnabled: z.boolean().optional().default(true)
});

const updateAlertSchema = z.object({
  label: z.string().trim().min(2).max(40).optional(),
  direction: z.enum(["above", "below"]).optional(),
  threshold: z.number().positive().optional(),
  isEnabled: z.boolean().optional()
});

function mapAlert(row: {
  id: string;
  label: string;
  symbol: string;
  direction: string;
  threshold: { toString(): string };
  isEnabled: boolean;
  createdAt: Date;
}): AlertRule {
  return {
    id: row.id,
    label: row.label,
    symbol: row.symbol,
    direction: row.direction === "below" ? "below" : "above",
    threshold: Number(row.threshold.toString()),
    isEnabled: row.isEnabled,
    createdAt: row.createdAt.toISOString()
  };
}

let memoryAlerts: AlertRule[] = [...sampleAlerts];

export async function listAlerts(): Promise<AlertRule[]> {
  if (!hasUsableDb || !prisma) {
    return memoryAlerts;
  }

  try {
    const rows = await prisma.alertRule.findMany({
      orderBy: { createdAt: "desc" }
    });

    if (rows.length === 0) {
      return memoryAlerts;
    }

    return rows.map(mapAlert);
  } catch {
    return memoryAlerts;
  }
}

export async function createAlert(input: unknown): Promise<AlertRule> {
  const payload = createAlertSchema.parse(input);
  if (!hasUsableDb || !prisma) {
    const rule: AlertRule = {
      id: crypto.randomUUID(),
      label: payload.label,
      symbol: payload.symbol,
      direction: payload.direction,
      threshold: payload.threshold,
      isEnabled: payload.isEnabled,
      createdAt: new Date().toISOString()
    };
    memoryAlerts = [rule, ...memoryAlerts];
    return rule;
  }

  try {
    const row = await prisma.alertRule.create({
      data: payload
    });
    return mapAlert(row);
  } catch {
    const fallbackRule: AlertRule = {
      id: crypto.randomUUID(),
      label: payload.label,
      symbol: payload.symbol,
      direction: payload.direction,
      threshold: payload.threshold,
      isEnabled: payload.isEnabled,
      createdAt: new Date().toISOString()
    };
    memoryAlerts = [fallbackRule, ...memoryAlerts];
    return fallbackRule;
  }
}

export async function updateAlert(id: string, input: unknown): Promise<AlertRule | null> {
  const payload = updateAlertSchema.parse(input);

  if (!hasUsableDb || !prisma) {
    const index = memoryAlerts.findIndex((a) => a.id === id);
    if (index < 0) {
      return null;
    }
    memoryAlerts[index] = {
      ...memoryAlerts[index],
      ...payload
    };
    return memoryAlerts[index];
  }

  try {
    const row = await prisma.alertRule.update({
      where: { id },
      data: payload
    });
    return mapAlert(row);
  } catch {
    return null;
  }
}
