import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <div className="border border-stone bg-white/75 p-8 sm:p-12 space-y-4">
        <p className="text-xs font-medium text-kumkum">Page 404</p>
        <h1 className="font-display text-3xl sm:text-4xl text-umber">
          This alcove could not be found
        </h1>
        <p className="max-w-[55ch] text-base text-umber-muted">
          The page or offering you asked for may have moved. Browse all sacred departments or
          return to the main sanctum.
        </p>
        <div className="pt-3 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-sm bg-brass px-5 py-2.5 text-sm font-medium text-umber"
          >
            Return home
          </Link>
          <Link
            href="/shop"
            className="rounded-sm border border-stone bg-marble px-5 py-2.5 text-sm font-medium text-umber"
          >
            Browse all offerings
          </Link>
        </div>
      </div>
    </div>
  );
}
