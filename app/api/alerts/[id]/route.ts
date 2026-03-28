import { NextRequest } from "next/server";
import { ZodError } from "zod";
import { jsonError, jsonOk } from "@/lib/http";
import { updateAlert } from "@/lib/services/alert-repository";
import { patchAlertInputSchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

type RouteContext = {
  params: {
    id: string;
  };
};

export async function PATCH(request: NextRequest, context: RouteContext) {
  try {
    const body = await request.json();
    const payload = patchAlertInputSchema.parse(body);
    const rule = await updateAlert(context.params.id, payload);

    if (!rule) {
      return jsonError("Alert not found", 404);
    }
    return jsonOk({ rule });
  } catch (error) {
    if (error instanceof ZodError) {
      return jsonError(error.issues[0]?.message ?? "Validation error", 422);
    }
    return jsonError(error instanceof Error ? error.message : "Failed to update alert", 500);
  }
}
