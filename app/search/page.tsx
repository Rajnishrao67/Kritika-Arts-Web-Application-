import type { Metadata } from "next";
import Link from "next/link";
import { search } from "@/lib/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildWhatsappUrl } from "@/lib/format";

export const metadata: Metadata = {
  title: "Search Catalog",
  description: "Search marble idols, brass Akhand Jyot lamps, malas, and granite shilalekh.",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const results = search(q);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Search" }]} />
      <h1 className="font-display text-3xl sm:text-4xl text-umber mb-2">
        {q ? `Results for “${q}”` : "Search Kritika Arts"}
      </h1>
      <p className="text-sm text-umber-muted mb-8">
        Found {results.products.length} product{results.products.length === 1 ? "" : "s"} and{" "}
        {results.categories.length} matching department{results.categories.length === 1 ? "" : "s"}.
      </p>

      {results.categories.length > 0 && (
        <div className="mb-10">
          <h2 className="font-display text-xl text-umber mb-3">Matching categories</h2>
          <div className="flex flex-wrap gap-2">
            {results.categories.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="border border-stone bg-white/80 px-3.5 py-2 text-sm text-umber hover:border-brass-deep"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      )}

      {results.products.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {results.products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="border border-stone bg-white/70 p-8 max-w-xl">
          <p className="text-base text-umber">
            No catalog items matched &ldquo;{q}&rdquo;.
          </p>
          <p className="mt-2 text-sm text-umber-muted">
            Many temple articles, Shivlings, and marble murtis are available directly at our Korba
            showroom.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="rounded-sm bg-brass px-5 py-2.5 text-sm font-medium text-umber"
            >
              View all offerings
            </Link>
            <a
              href={buildWhatsappUrl(`Namaste Kritika Arts, I am searching for: ${q}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm border border-tulsi bg-tulsi-light px-5 py-2.5 text-sm font-medium text-tulsi"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
