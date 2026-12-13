"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { LayoutGrid, List, MessageCircle } from "lucide-react";
import {
  getUiCopy,
  type CategoryDocument,
  type ProductDocument,
} from "@/lib/catalog";
import { ProductCard } from "./ProductCard";
import { buildWhatsappUrl } from "@/lib/format";
import { useAppStore } from "@/store/useAppStore";

interface CatalogViewProps {
  products: ProductDocument[];
  title: string;
  intro: string;
  subcategories?: { name: string; nameHi: string; href: string }[];
  categoryNode?: CategoryDocument;
}

const PAGE_SIZE = 8;

export function CatalogView({
  products,
  title,
  intro,
  subcategories = [],
}: CatalogViewProps) {
  const language = useAppStore((s) => s.language);
  const t = getUiCopy(language).emptyCategory;

  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [material, setMaterial] = useState<string>("all");
  const [minRating, setMinRating] = useState<number>(0);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sort, setSort] = useState<"popularity" | "newest" | "price-asc" | "price-desc">("popularity");
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState<number>(1);

  const materials = useMemo(() => {
    const unique = new Set(products.map((p) => p.material));
    return ["all", ...Array.from(unique)];
  }, [products]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (p.price > maxPrice) return false;
      if (material !== "all" && p.material !== material) return false;
      if (minRating > 0 && p.rating < minRating) return false;
      if (inStockOnly && p.stock <= 0) return false;
      return true;
    });

    if (sort === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sort === "newest") {
      list = [...list].reverse();
    } else {
      list = [...list].sort((a, b) => b.reviewCount - a.reviewCount);
    }
    return list;
  }, [products, maxPrice, material, minRating, inStockOnly, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paged = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div className="space-y-8">
      <div className="border-b border-stone pb-6">
        <h1 className="font-display text-3xl sm:text-4xl text-umber">{title}</h1>
        <p className="mt-2.5 max-w-[68ch] text-base text-umber-muted leading-relaxed">
          {intro}
        </p>

        {subcategories.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {subcategories.map((sub) => (
              <Link
                key={sub.href}
                href={sub.href}
                className="border border-stone bg-white/70 px-3 py-1.5 text-xs font-medium text-umber hover:border-brass-deep transition-colors"
              >
                {language === "hi" ? sub.nameHi : sub.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      {products.length === 0 ? (
        <div className="border border-stone bg-white/60 p-8 sm:p-12 max-w-2xl">
          <h2 className="font-display text-2xl text-umber">{t.title}</h2>
          <p className="mt-3 text-base text-umber-muted max-w-[60ch]">
            {t.message}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/category/statues/marble-idols"
              className="rounded-sm bg-brass px-5 py-2.5 text-sm font-medium text-umber hover:bg-brass/90"
            >
              {t.browseMarble}
            </Link>
            <a
              href={buildWhatsappUrl(`Namaste Kritika Arts, please share available items in: ${title}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-tulsi bg-tulsi-light px-5 py-2.5 text-sm font-medium text-tulsi hover:bg-tulsi hover:text-marble transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.askWhatsapp}</span>
            </a>
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-4 border border-stone bg-white/60 p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <label className="flex items-center gap-2 text-umber">
                <span>Max price: ₹{maxPrice.toLocaleString("en-IN")}</span>
                <input
                  type="range"
                  min={500}
                  max={10000}
                  step={250}
                  value={maxPrice}
                  onChange={(e) => {
                    setMaxPrice(Number(e.target.value));
                    setPage(1);
                  }}
                  className="accent-brass-deep"
                />
              </label>

              <label className="flex items-center gap-2 text-umber">
                <span>Material:</span>
                <select
                  value={material}
                  onChange={(e) => {
                    setMaterial(e.target.value);
                    setPage(1);
                  }}
                  className="border border-stone bg-marble px-2.5 py-1.5 text-xs text-umber"
                >
                  {materials.map((m) => (
                    <option key={m} value={m}>
                      {m === "all" ? "All materials" : m}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex items-center gap-2 text-umber">
                <span>Rating:</span>
                <select
                  value={minRating}
                  onChange={(e) => {
                    setMinRating(Number(e.target.value));
                    setPage(1);
                  }}
                  className="border border-stone bg-marble px-2.5 py-1.5 text-xs text-umber"
                >
                  <option value={0}>Any rating</option>
                  <option value={4}>4★ &amp; above</option>
                  <option value={4.8}>4.8★ &amp; above</option>
                </select>
              </label>

              <label className="inline-flex items-center gap-2 text-umber cursor-pointer">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => {
                    setInStockOnly(e.target.checked);
                    setPage(1);
                  }}
                  className="accent-tulsi"
                />
                <span>In stock only</span>
              </label>
            </div>

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <label className="flex items-center gap-2 text-xs text-umber">
                <span>Sort:</span>
                <select
                  value={sort}
                  onChange={(e) =>
                    setSort(
                      e.target.value as "popularity" | "newest" | "price-asc" | "price-desc"
                    )
                  }
                  className="border border-stone bg-marble px-2.5 py-1.5 text-xs text-umber"
                >
                  <option value="popularity">Popularity</option>
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                </select>
              </label>

              <div className="inline-flex border border-stone bg-marble">
                <button
                  type="button"
                  onClick={() => setLayout("grid")}
                  aria-label="Grid view"
                  aria-pressed={layout === "grid"}
                  className={`p-1.5 ${layout === "grid" ? "bg-umber text-marble" : "text-umber"}`}
                >
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setLayout("list")}
                  aria-label="List view"
                  aria-pressed={layout === "list"}
                  className={`p-1.5 ${layout === "list" ? "bg-umber text-marble" : "text-umber"}`}
                >
                  <List className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {paged.length === 0 ? (
            <div className="border border-stone bg-white/60 p-8 text-center">
              <p className="text-base text-umber">No items match those filter settings.</p>
              <button
                type="button"
                onClick={() => {
                  setMaxPrice(10000);
                  setMaterial("all");
                  setMinRating(0);
                  setInStockOnly(false);
                }}
                className="mt-3 text-sm font-medium text-brass-deep underline underline-offset-4"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div
              className={
                layout === "grid"
                  ? "grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
                  : "space-y-4"
              }
            >
              {paged.map((product) => (
                <ProductCard key={product._id} product={product} layout={layout} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <nav aria-label="Pagination" className="flex items-center justify-center gap-2 pt-4">
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={`h-9 w-9 border text-xs font-medium ${
                    num === currentPage
                      ? "border-umber bg-umber text-marble"
                      : "border-stone bg-white text-umber hover:border-brass-deep"
                  }`}
                >
                  {num}
                </button>
              ))}
            </nav>
          )}
        </>
      )}
    </div>
  );
}
