import Link from "next/link";
import type { ReactNode } from "react";

type ShellProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export function Shell({ title, subtitle, children }: ShellProps) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8 flex flex-col gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)]/90 p-6 shadow-glow backdrop-blur md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">Gold Monitor v1</p>
          <h1 className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">{title}</h1>
          <p className="mt-2 text-sm text-[var(--muted)] sm:text-base">{subtitle}</p>
        </div>
        <nav className="flex gap-3 text-sm">
          <Link href="/" className="rounded-full border border-[var(--line)] px-4 py-2 transition hover:border-[var(--brand)] hover:text-[var(--brand)]">
            Home
          </Link>
          <Link href="/monitor" className="rounded-full border border-[var(--line)] px-4 py-2 transition hover:border-[var(--brand)] hover:text-[var(--brand)]">
            Monitor
          </Link>
        </nav>
      </header>
      {children}
    </main>
  );
}
