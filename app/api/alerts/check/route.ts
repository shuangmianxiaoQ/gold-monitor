import { jsonError, jsonOk } from "@/lib/http";
import { evaluateAlerts } from "@/lib/services/alert-evaluator";
import { listAlerts } from "@/lib/services/alert-repository";
import { getLatestSnapshot } from "@/lib/services/snapshot-repository";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [snapshot, rules] = await Promise.all([getLatestSnapshot(), listAlerts()]);
    const triggered = evaluateAlerts(snapshot, rules);
    return jsonOk({ snapshot, triggered });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Failed to evaluate alerts", 500);
  }
}
