import { GOLD_SYMBOL, icbcConfig } from "@/lib/config";
import { toNumber } from "@/lib/number";
import type { GoldSnapshot } from "@/lib/types";

type RawMap = Record<string, unknown>;

function pickFirst(raw: RawMap, keys: string[], fallback = 0) {
  for (const key of keys) {
    if (raw[key] !== undefined && raw[key] !== null) {
      return toNumber(raw[key], fallback);
    }
  }
  return fallback;
}

function normalizeSnapshot(accountRaw: RawMap, marketRaw: RawMap): GoldSnapshot {
  const accountGoldBuy = pickFirst(accountRaw, ["buyPrice", "buy", "bidPrice", "priceBuy", "accountBuy"]);
  const accountGoldSell = pickFirst(accountRaw, ["sellPrice", "sell", "askPrice", "priceSell", "accountSell"]);
  const marketPrice = pickFirst(marketRaw, ["lastPrice", "latest", "price", "marketPrice", "dealPrice"], (accountGoldBuy + accountGoldSell) / 2);
  const previousClose = pickFirst(marketRaw, ["prevClose", "yesterdayClose", "closePrev"], marketPrice);

  return {
    id: crypto.randomUUID(),
    source: "icbc",
    symbol: String(accountRaw.symbol ?? marketRaw.symbol ?? GOLD_SYMBOL),
    accountGoldBuy,
    accountGoldSell,
    marketPrice,
    todayChange: Number((marketPrice - previousClose).toFixed(4)),
    capturedAt: new Date().toISOString()
  };
}

async function fetchJson(url: string): Promise<unknown> {
  const headers: Record<string, string> = {
    accept: "application/json"
  };

  if (icbcConfig.authToken && icbcConfig.authHeader) {
    headers[icbcConfig.authHeader] = icbcConfig.authToken;
  }

  const response = await fetch(url, {
    headers,
    cache: "no-store",
    next: { revalidate: 0 }
  });

  if (!response.ok) {
    throw new Error(`ICBC request failed: ${response.status}`);
  }

  return response.json();
}

function findObject(value: unknown): RawMap {
  if (!value || typeof value !== "object") {
    return {};
  }

  if (Array.isArray(value)) {
    const first = value.find((item) => item && typeof item === "object");
    return (first as RawMap | undefined) ?? {};
  }

  const raw = value as RawMap;
  if (Array.isArray(raw.data)) {
    const first = raw.data.find((item) => item && typeof item === "object");
    return (first as RawMap | undefined) ?? {};
  }

  if (raw.data && typeof raw.data === "object") {
    return raw.data as RawMap;
  }

  return raw;
}

export async function fetchIcbcSnapshot(): Promise<GoldSnapshot> {
  const [accountResult, marketResult] = await Promise.all([
    fetchJson(icbcConfig.accountGoldUrl),
    fetchJson(icbcConfig.marketGoldUrl)
  ]);

  const accountRaw = findObject(accountResult);
  const marketRaw = findObject(marketResult);
  return normalizeSnapshot(accountRaw, marketRaw);
}
