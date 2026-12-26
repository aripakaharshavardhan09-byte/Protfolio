import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
        404
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold text-[var(--text)]">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-[var(--text-muted)]">
        The page you requested does not exist or is restricted to local development.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Return Home
      </Link>
    </div>
  );
}
