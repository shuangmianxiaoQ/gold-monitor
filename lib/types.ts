export type GoldSource = "icbc" | "sample";

export type GoldSnapshot = {
  id: string;
  source: GoldSource;
  symbol: string;
  accountGoldBuy: number;
  accountGoldSell: number;
  marketPrice: number;
  todayChange: number;
  capturedAt: string;
};

export type GoldPoint = {
  date: string;
  value: number;
};

export type AlertDirection = "above" | "below";

export type AlertRule = {
  id: string;
  label: string;
  symbol: string;
  direction: AlertDirection;
  threshold: number;
  isEnabled: boolean;
  createdAt: string;
};

export type CurrentGoldResponse = {
  source: GoldSource;
  intervalSeconds: number;
  current: GoldSnapshot;
  trend7d: GoldPoint[];
};
