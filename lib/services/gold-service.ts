import { GOLD_SYMBOL, POLL_INTERVAL_SECONDS } from "@/lib/config";
import { sampleSnapshots } from "@/lib/sample-data";
import { fetchIcbcSnapshot } from "@/lib/services/icbc";
import {
  createSnapshot,
  getLatestSnapshot,
  getRecentSnapshots
} from "@/lib/services/snapshot-repository";
import type { CurrentGoldResponse, GoldPoint, GoldSnapshot } from "@/lib/types";

export async function fetchAndStoreSnapshot(): Promise<GoldSnapshot> {
  let snapshot: GoldSnapshot;
  try {
    snapshot = await fetchIcbcSnapshot();
  } catch {
    const latest = await getLatestSnapshot();
    snapshot = {
      ...latest,
      id: crypto.randomUUID(),
      source: "sample",
      capturedAt: new Date().toISOString()
    };
  }

  return createSnapshot(snapshot);
}

function to7DayTrend(snapshots: GoldSnapshot[]): GoldPoint[] {
  const series = snapshots.slice(-7);

  if (series.length >= 7) {
    return series.map((item) => ({
      date: item.capturedAt.slice(0, 10),
      value: item.marketPrice
    }));
  }

  return sampleSnapshots.slice(-7).map((item) => ({
    date: item.capturedAt.slice(0, 10),
    value: item.marketPrice
  }));
}

export async function getCurrentOverview(): Promise<CurrentGoldResponse> {
  const [current, recent] = await Promise.all([getLatestSnapshot(), getRecentSnapshots(14)]);

  return {
    source: current.source,
    intervalSeconds: POLL_INTERVAL_SECONDS,
    current: {
      ...current,
      symbol: current.symbol || GOLD_SYMBOL
    },
    trend7d: to7DayTrend(recent)
  };
}
