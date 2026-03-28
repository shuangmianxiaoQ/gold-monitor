import type { AlertRule, GoldSnapshot } from "@/lib/types";

export type TriggeredAlert = {
  id: string;
  label: string;
  symbol: string;
  message: string;
};

export function evaluateAlerts(snapshot: GoldSnapshot, rules: AlertRule[]): TriggeredAlert[] {
  return rules
    .filter((rule) => rule.isEnabled && rule.symbol === snapshot.symbol)
    .filter((rule) =>
      rule.direction === "above"
        ? snapshot.marketPrice >= rule.threshold
        : snapshot.marketPrice <= rule.threshold
    )
    .map((rule) => ({
      id: rule.id,
      label: rule.label,
      symbol: rule.symbol,
      message:
        rule.direction === "above"
          ? `${rule.label}: ${snapshot.marketPrice.toFixed(2)} is above ${rule.threshold.toFixed(2)}`
          : `${rule.label}: ${snapshot.marketPrice.toFixed(2)} is below ${rule.threshold.toFixed(2)}`
    }));
}
