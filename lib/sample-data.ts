import type { AlertRule, GoldSnapshot } from "@/lib/types";

const now = Date.now();
const oneDayMs = 24 * 60 * 60 * 1000;

export const sampleSnapshots: GoldSnapshot[] = [
  { id: "s1", source: "sample", symbol: "AU99.99", accountGoldBuy: 564.12, accountGoldSell: 568.55, marketPrice: 566.11, todayChange: -1.23, capturedAt: new Date(now - 6 * oneDayMs).toISOString() },
  { id: "s2", source: "sample", symbol: "AU99.99", accountGoldBuy: 565.66, accountGoldSell: 570.24, marketPrice: 567.92, todayChange: 0.42, capturedAt: new Date(now - 5 * oneDayMs).toISOString() },
  { id: "s3", source: "sample", symbol: "AU99.99", accountGoldBuy: 563.48, accountGoldSell: 568.05, marketPrice: 565.44, todayChange: -0.67, capturedAt: new Date(now - 4 * oneDayMs).toISOString() },
  { id: "s4", source: "sample", symbol: "AU99.99", accountGoldBuy: 567.02, accountGoldSell: 571.77, marketPrice: 569.91, todayChange: 1.08, capturedAt: new Date(now - 3 * oneDayMs).toISOString() },
  { id: "s5", source: "sample", symbol: "AU99.99", accountGoldBuy: 569.11, accountGoldSell: 573.68, marketPrice: 571.23, todayChange: 0.64, capturedAt: new Date(now - 2 * oneDayMs).toISOString() },
  { id: "s6", source: "sample", symbol: "AU99.99", accountGoldBuy: 566.35, accountGoldSell: 571.1, marketPrice: 568.27, todayChange: -0.92, capturedAt: new Date(now - oneDayMs).toISOString() },
  { id: "s7", source: "sample", symbol: "AU99.99", accountGoldBuy: 570.91, accountGoldSell: 575.73, marketPrice: 572.48, todayChange: 1.57, capturedAt: new Date(now - 30 * 60 * 1000).toISOString() }
];

export const sampleAlerts: AlertRule[] = [
  {
    id: "a1",
    label: "Breakout guard",
    symbol: "AU99.99",
    direction: "above",
    threshold: 576,
    isEnabled: true,
    createdAt: new Date(now - 3 * oneDayMs).toISOString()
  },
  {
    id: "a2",
    label: "Pullback watch",
    symbol: "AU99.99",
    direction: "below",
    threshold: 560,
    isEnabled: true,
    createdAt: new Date(now - 2 * oneDayMs).toISOString()
  }
];
