"use client";

import { useEffect, useState } from "react";
import { fmtDateTime, fmtDelta, fmtPrice } from "@/lib/format";
import { POLL_INTERVAL_SECONDS } from "@/lib/config";
import type { CurrentGoldResponse } from "@/lib/types";
import { TrendChart } from "@/components/trend-chart";

type HomeDashboardProps = {
  initial: CurrentGoldResponse;
};

export function HomeDashboard({ initial }: HomeDashboardProps) {
  const [data, setData] = useState(initial);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let alive = true;

    async function refresh() {
      setLoading(true);
      try {
        const response = await fetch("/api/gold/current", { cache: "no-store" });
        if (!response.ok) {
          return;
        }
        const json = (await response.json()) as CurrentGoldResponse;
        if (alive) {
          setData(json);
        }
      } finally {
        if (alive) {
          setLoading(false);
        }
      }
    }

    const timer = setInterval(refresh, POLL_INTERVAL_SECONDS * 1000);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, []);

  const changeClass =
    data.current.todayChange > 0
      ? "text-[var(--good)]"
      : data.current.todayChange < 0
        ? "text-[var(--bad)]"
        : "text-[var(--muted)]";

  return (
    <section className="grid gap-5">
      <div className="grid gap-4 md:grid-cols-3">
        <article className="fade-up rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5">
          <p className="text-sm text-[var(--muted)]">Current Market Price</p>
          <p className="mt-2 text-3xl font-semibold">{fmtPrice(data.current.marketPrice)}</p>
          <p className="mt-2 text-xs text-[var(--muted)]">{data.current.symbol} / updated {fmtDateTime(data.current.capturedAt)}</p>
        </article>
        <article className="fade-up rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 [animation-delay:80ms]">
          <p className="text-sm text-[var(--muted)]">Today Change</p>
          <p className={`mt-2 text-3xl font-semibold ${changeClass}`}>{fmtDelta(data.current.todayChange)}</p>
          <p className="mt-2 text-xs text-[var(--muted)]">Derived from ICBC market close reference</p>
        </article>
        <article className="fade-up rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 [animation-delay:140ms]">
          <p className="text-sm text-[var(--muted)]">Account Gold Buy / Sell</p>
          <p className="mt-2 text-lg font-medium">{fmtPrice(data.current.accountGoldBuy)} / {fmtPrice(data.current.accountGoldSell)}</p>
          <p className="mt-2 text-xs text-[var(--muted)]">Source: {data.source.toUpperCase()} / refresh each {data.intervalSeconds}s</p>
        </article>
      </div>
      <TrendChart points={data.trend7d} />
      <div className="flex items-center justify-between rounded-xl border border-dashed border-[var(--line)] bg-[var(--card)] px-4 py-3 text-sm text-[var(--muted)]">
        <span>Auto refresh is poll-ready for 30 second backend cadence.</span>
        <span>{loading ? "syncing..." : "live"}</span>
      </div>
    </section>
  );
}
