import { NextRequest } from "next/server";
import { ZodError } from "zod";
import { jsonError, jsonOk } from "@/lib/http";
import { createAlert, listAlerts } from "@/lib/services/alert-repository";
import { createAlertInputSchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

export async function GET(_request: NextRequest) {
  try {
    const rules = await listAlerts();
    return jsonOk({ rules });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Failed to list alerts", 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const payload = createAlertInputSchema.parse(body);
    const rule = await createAlert(payload);
    return jsonOk({ rule }, 201);
  } catch (error) {
    if (error instanceof ZodError) {
      return jsonError(error.issues[0]?.message ?? "Validation error", 422);
    }
    return jsonError(error instanceof Error ? error.message : "Failed to create alert", 500);
  }
}
