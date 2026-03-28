"use client";

import type { GoldPoint } from "@/lib/types";

type TrendChartProps = {
  points: GoldPoint[];
};

function getPath(points: GoldPoint[]) {
  if (points.length === 0) {
    return "";
  }

  const width = 640;
  const height = 220;
  const pad = 20;
  const values = points.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(0.0001, max - min);

  return points
    .map((point, i) => {
      const x = pad + (i / Math.max(points.length - 1, 1)) * (width - pad * 2);
      const y = height - pad - ((point.value - min) / span) * (height - pad * 2);
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

export function TrendChart({ points }: TrendChartProps) {
  const path = getPath(points);

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 shadow-sm fade-up">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-base font-semibold">7 Day Trend</h3>
        <span className="text-xs text-[var(--muted)]">from backend snapshots</span>
      </div>
      <svg viewBox="0 0 640 220" className="h-56 w-full">
        <defs>
          <linearGradient id="line" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#d0ab66" />
            <stop offset="100%" stopColor="#a7742b" />
          </linearGradient>
        </defs>
        <path d={path} fill="none" stroke="url(#line)" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <div className="mt-2 grid grid-cols-7 gap-2 text-[11px] text-[var(--muted)]">
        {points.map((point) => (
          <span key={`${point.date}-${point.value}`} className="text-center">
            {point.date.slice(5)}
          </span>
        ))}
      </div>
    </div>
  );
}
