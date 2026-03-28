"use client";

import { useEffect, useMemo, useState } from "react";
import { fmtPrice } from "@/lib/format";
import type { AlertDirection, AlertRule } from "@/lib/types";

type MonitorPanelProps = {
  initialRules: AlertRule[];
  currentPrice: number;
};

type FormState = {
  label: string;
  direction: AlertDirection;
  threshold: string;
};

const defaultForm: FormState = {
  label: "",
  direction: "above",
  threshold: ""
};

export function MonitorPanel({ initialRules, currentPrice }: MonitorPanelProps) {
  const [rules, setRules] = useState<AlertRule[]>(initialRules);
  const [form, setForm] = useState<FormState>(defaultForm);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function refreshRules() {
    const response = await fetch("/api/alerts", { cache: "no-store" });
    if (!response.ok) {
      return;
    }
    const json = (await response.json()) as { rules: AlertRule[] };
    setRules(json.rules);
  }

  useEffect(() => {
    const timer = setInterval(refreshRules, 30000);
    return () => clearInterval(timer);
  }, []);

  const preview = useMemo(() => {
    const threshold = Number(form.threshold);
    if (!threshold || threshold <= 0) {
      return "Set a threshold to preview trigger state";
    }
    if (form.direction === "above") {
      return currentPrice >= threshold ? "Would trigger now" : "Not triggered yet";
    }
    return currentPrice <= threshold ? "Would trigger now" : "Not triggered yet";
  }, [currentPrice, form.direction, form.threshold]);

  async function submitRule(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const threshold = Number(form.threshold);
    if (!form.label.trim() || !threshold || threshold <= 0) {
      setError("Please provide a valid label and threshold.");
      return;
    }

    setBusy(true);
    try {
      const response = await fetch("/api/alerts", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          label: form.label,
          symbol: "AU99.99",
          direction: form.direction,
          threshold
        })
      });

      if (!response.ok) {
        const json = (await response.json()) as { error?: string };
        setError(json.error ?? "Failed to add alert.");
        return;
      }

      setForm(defaultForm);
      await refreshRules();
    } finally {
      setBusy(false);
    }
  }

  async function toggleRule(rule: AlertRule) {
    setBusy(true);
    try {
      await fetch(`/api/alerts/${rule.id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ isEnabled: !rule.isEnabled })
      });
      await refreshRules();
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
      <article className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 shadow-sm fade-up">
        <h2 className="text-lg font-semibold">Price Reminder Style Alerts</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">Create threshold reminders and keep the monitor page open like a watchlist.</p>

        <form onSubmit={submitRule} className="mt-5 grid gap-3">
          <input
            value={form.label}
            onChange={(event) => setForm((prev) => ({ ...prev, label: event.target.value }))}
            className="h-11 rounded-xl border border-[var(--line)] bg-white px-3 text-sm outline-none focus:border-[var(--brand)]"
            placeholder="Alert label (eg. quick breakout)"
          />
          <div className="grid grid-cols-2 gap-3">
            <select
              value={form.direction}
              onChange={(event) => setForm((prev) => ({ ...prev, direction: event.target.value as AlertDirection }))}
              className="h-11 rounded-xl border border-[var(--line)] bg-white px-3 text-sm outline-none focus:border-[var(--brand)]"
            >
              <option value="above">Above</option>
              <option value="below">Below</option>
            </select>
            <input
              value={form.threshold}
              onChange={(event) => setForm((prev) => ({ ...prev, threshold: event.target.value }))}
              className="h-11 rounded-xl border border-[var(--line)] bg-white px-3 text-sm outline-none focus:border-[var(--brand)]"
              placeholder="Threshold"
              inputMode="decimal"
            />
          </div>
          <div className="rounded-xl border border-dashed border-[var(--line)] px-3 py-2 text-sm text-[var(--muted)]">{preview}</div>
          {error ? <p className="text-sm text-[var(--bad)]">{error}</p> : null}
          <button
            className="h-11 rounded-xl bg-[var(--brand)] text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
            disabled={busy}
            type="submit"
          >
            {busy ? "Saving..." : "Add Alert"}
          </button>
        </form>
      </article>

      <article className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 shadow-sm fade-up [animation-delay:80ms]">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-lg font-semibold">Active Rules</h2>
          <p className="text-xs text-[var(--muted)]">Current: {fmtPrice(currentPrice)}</p>
        </div>
        <ul className="grid gap-3">
          {rules.map((rule) => (
            <li key={rule.id} className="rounded-xl border border-[var(--line)] bg-white px-3 py-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium">{rule.label}</p>
                  <p className="text-xs text-[var(--muted)]">
                    {rule.direction === "above" ? ">=" : "<="} {fmtPrice(rule.threshold)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleRule(rule)}
                  className={`rounded-full px-3 py-1 text-xs font-medium ${rule.isEnabled ? "bg-emerald-100 text-emerald-700" : "bg-stone-200 text-stone-600"}`}
                  disabled={busy}
                >
                  {rule.isEnabled ? "Enabled" : "Disabled"}
                </button>
              </div>
            </li>
          ))}
          {rules.length === 0 ? <li className="text-sm text-[var(--muted)]">No rules yet.</li> : null}
        </ul>
      </article>
    </section>
  );
}
