import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-start justify-center px-4 py-24 sm:px-6">
      <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
        404 // ROUTE NOT FOUND
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
        No execution route at this path.
      </h1>
      <p className="mt-4 text-base leading-relaxed text-ink-secondary">
        The case study or page you requested does not exist on this desk. Return
        to the main ledger or press <kbd className="rounded border border-hairline bg-surface px-1.5 py-0.5 font-mono text-xs text-ink">⌘K</kbd> to jump anywhere.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 font-mono text-xs font-bold tracking-wider text-accent-ink uppercase transition-opacity hover:opacity-90"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return to Desk</span>
      </Link>
    </div>
  );
}
