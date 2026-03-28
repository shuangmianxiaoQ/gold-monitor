import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Gold Monitor v1</p>
      <h1 className="mt-2 text-3xl font-semibold">Page not found</h1>
      <p className="mt-3 text-sm text-[var(--muted)]">The requested route does not exist. Return to dashboard.</p>
      <Link href="/" className="mt-6 rounded-full border border-[var(--line)] px-5 py-2 text-sm transition hover:border-[var(--brand)] hover:text-[var(--brand)]">
        Back Home
      </Link>
    </main>
  );
}
