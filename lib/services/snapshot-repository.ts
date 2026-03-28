import { hasUsableDb } from "@/lib/config";
import { prisma } from "@/lib/prisma";
import { sampleSnapshots } from "@/lib/sample-data";
import type { GoldSnapshot } from "@/lib/types";

function mapSnapshot(row: {
  id: string;
  source: string;
  symbol: string;
  accountGoldBuy: { toString(): string };
  accountGoldSell: { toString(): string };
  marketPrice: { toString(): string };
  todayChange: { toString(): string };
  capturedAt: Date;
}): GoldSnapshot {
  return {
    id: row.id,
    source: row.source === "icbc" ? "icbc" : "sample",
    symbol: row.symbol,
    accountGoldBuy: Number(row.accountGoldBuy.toString()),
    accountGoldSell: Number(row.accountGoldSell.toString()),
    marketPrice: Number(row.marketPrice.toString()),
    todayChange: Number(row.todayChange.toString()),
    capturedAt: row.capturedAt.toISOString()
  };
}

export async function getLatestSnapshot(): Promise<GoldSnapshot> {
  if (!hasUsableDb || !prisma) {
    return sampleSnapshots[sampleSnapshots.length - 1];
  }

  try {
    const latest = await prisma.goldSnapshot.findFirst({
      orderBy: { capturedAt: "desc" }
    });

    if (!latest) {
      return sampleSnapshots[sampleSnapshots.length - 1];
    }

    return mapSnapshot(latest);
  } catch {
    return sampleSnapshots[sampleSnapshots.length - 1];
  }
}

export async function getRecentSnapshots(limit = 14): Promise<GoldSnapshot[]> {
  if (!hasUsableDb || !prisma) {
    return [...sampleSnapshots].slice(-limit);
  }

  try {
    const rows = await prisma.goldSnapshot.findMany({
      orderBy: { capturedAt: "desc" },
      take: limit
    });

    if (rows.length === 0) {
      return [...sampleSnapshots].slice(-limit);
    }

    return rows.reverse().map(mapSnapshot);
  } catch {
    return [...sampleSnapshots].slice(-limit);
  }
}

export async function createSnapshot(snapshot: GoldSnapshot): Promise<GoldSnapshot> {
  if (!hasUsableDb || !prisma) {
    return snapshot;
  }

  try {
    const row = await prisma.goldSnapshot.create({
      data: {
        source: snapshot.source,
        symbol: snapshot.symbol,
        accountGoldBuy: snapshot.accountGoldBuy,
        accountGoldSell: snapshot.accountGoldSell,
        marketPrice: snapshot.marketPrice,
        todayChange: snapshot.todayChange,
        capturedAt: new Date(snapshot.capturedAt)
      }
    });

    return mapSnapshot(row);
  } catch {
    return snapshot;
  }
}
