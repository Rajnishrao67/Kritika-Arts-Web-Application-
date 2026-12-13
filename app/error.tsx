"use client";

import Link from "next/link";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <div className="border border-stone bg-white/75 p-8 sm:p-12 space-y-4">
        <p className="text-xs font-medium text-kumkum">Something interrupted this page</p>
        <h1 className="font-display text-3xl text-umber">We ran into an unexpected error</h1>
        <p className="text-sm text-umber-muted max-w-[55ch]">
          {error.message || "Please try reloading this view or return to the storefront."}
        </p>
        <div className="pt-3 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-sm bg-brass px-5 py-2.5 text-sm font-medium text-umber"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-sm border border-stone bg-marble px-5 py-2.5 text-sm font-medium text-umber"
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}
