import { NextRequest } from "next/server";
import { jsonError, jsonOk } from "@/lib/http";
import { evaluateAlerts } from "@/lib/services/alert-evaluator";
import { listAlerts } from "@/lib/services/alert-repository";
import { fetchAndStoreSnapshot } from "@/lib/services/gold-service";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const token = process.env.POLL_SECRET;
  if (token) {
    const provided = request.headers.get("x-poll-secret");
    if (provided !== token) {
      return jsonError("Unauthorized", 401);
    }
  }

  try {
    const snapshot = await fetchAndStoreSnapshot();
    const rules = await listAlerts();
    const triggered = evaluateAlerts(snapshot, rules);
    return jsonOk({ snapshot, triggered, checkedAt: new Date().toISOString() });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Failed to run poll", 500);
  }
}
