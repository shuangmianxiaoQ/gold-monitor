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
          <p className="text-sm text-[var(--muted)]">当前市场金价</p>
          <p className="mt-2 text-3xl font-semibold">{fmtPrice(data.current.marketPrice)}</p>
          <p className="mt-2 text-xs text-[var(--muted)]">{data.current.symbol} / 更新时间 {fmtDateTime(data.current.capturedAt)}</p>
        </article>
        <article className="fade-up rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 [animation-delay:80ms]">
          <p className="text-sm text-[var(--muted)]">今日涨跌</p>
          <p className={`mt-2 text-3xl font-semibold ${changeClass}`}>{fmtDelta(data.current.todayChange)}</p>
          <p className="mt-2 text-xs text-[var(--muted)]">基于工行市场参考价推导</p>
        </article>
        <article className="fade-up rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 [animation-delay:140ms]">
          <p className="text-sm text-[var(--muted)]">账户金买入 / 卖出</p>
          <p className="mt-2 text-lg font-medium">{fmtPrice(data.current.accountGoldBuy)} / {fmtPrice(data.current.accountGoldSell)}</p>
          <p className="mt-2 text-xs text-[var(--muted)]">数据源：{data.source.toUpperCase()} / 每 {data.intervalSeconds} 秒刷新一次</p>
        </article>
      </div>
      <TrendChart points={data.trend7d} />
      <div className="flex items-center justify-between rounded-xl border border-dashed border-[var(--line)] bg-[var(--card)] px-4 py-3 text-sm text-[var(--muted)]">
        <span>页面已接入 30 秒轮询节奏，可直接对接后端定时采集。</span>
        <span>{loading ? "同步中..." : "实时中"}</span>
      </div>
    </section>
  );
}
