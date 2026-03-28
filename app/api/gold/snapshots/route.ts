import { NextRequest } from "next/server";
import { jsonError, jsonOk } from "@/lib/http";
import {
  fetchAndStoreSnapshot,
  getCurrentOverview
} from "@/lib/services/gold-service";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const limitValue = Number(request.nextUrl.searchParams.get("limit") ?? "14");
  const limit = Number.isFinite(limitValue) ? Math.max(1, Math.min(100, limitValue)) : 14;

  try {
    const overview = await getCurrentOverview();
    return jsonOk({
      current: overview.current,
      trend: overview.trend7d.slice(-Math.min(limit, 7))
    });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Failed to list snapshots", 500);
  }
}

export async function POST() {
  try {
    const snapshot = await fetchAndStoreSnapshot();
    return jsonOk({ snapshot }, 201);
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Failed to create snapshot", 500);
  }
}
