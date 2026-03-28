import { NextRequest } from "next/server";
import { jsonError, jsonOk } from "@/lib/http";
import { getCurrentOverview } from "@/lib/services/gold-service";

export const dynamic = "force-dynamic";

export async function GET(_request: NextRequest) {
  try {
    const data = await getCurrentOverview();
    return jsonOk(data);
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Failed to get current gold", 500);
  }
}
