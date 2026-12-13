"use client";

import Link from "next/link";
import { DEITY_LINKS, getFestivals, getProducts, getUiCopy } from "@/lib/catalog";
import { useAppStore } from "@/store/useAppStore";
import { ProductCard } from "@/components/product/ProductCard";

export function FeaturedProductsSection() {
  const products = getProducts();
  const language = useAppStore((s) => s.language);
  const t = getUiCopy(language).home;

  return (
    <section className="border-y border-stone bg-white/55">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl text-umber">{t.featuredHeading}</h2>
            <p className="mt-2 max-w-[62ch] text-base text-umber-muted">{t.featuredSubheading}</p>
          </div>
          <Link
            href="/shop"
            className="text-sm font-medium text-brass-deep underline underline-offset-4 hover:text-umber"
          >
            View all offerings
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function DeityStrip() {
  const language = useAppStore((s) => s.language);
  const t = getUiCopy(language).home;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="mb-8 max-w-2xl">
        <h2 className="font-display text-3xl text-umber">{t.deityHeading}</h2>
        <p className="mt-2 text-base text-umber-muted">{t.deitySubheading}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {DEITY_LINKS.map((deity) => (
          <Link
            key={deity.id}
            href={deity.href}
            className="flex flex-col justify-between border border-stone bg-white/75 p-4 hover:border-brass-deep transition-colors"
          >
            <span className="font-display text-lg text-umber">
              {language === "hi" ? deity.nameHi : deity.name}
            </span>
            <span className="mt-2 text-xs text-umber-muted">{deity.subtitle}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function FestivalBanner() {
  const language = useAppStore((s) => s.language);
  const festivals = getFestivals();

  return (
    <section className="border-y border-stone marble-surface">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {festivals.map((fest) => (
            <div
              key={fest._id}
              className="flex flex-col justify-between border border-stone bg-marble/90 p-7"
            >
              <div>
                <p className="text-xs font-medium text-kumkum mb-2">
                  {language === "hi" ? fest.seasonNoteHi : fest.seasonNote}
                </p>
                <h2 className="font-display text-2xl text-umber">
                  {language === "hi" ? fest.titleHi : fest.title}
                </h2>
                <p className="mt-3 max-w-[58ch] text-sm text-umber-muted leading-relaxed">
                  {language === "hi" ? fest.descriptionHi : fest.description}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/category/${fest.categoryPath.join("/")}`}
                  className="rounded-sm bg-brass px-5 py-2.5 text-xs font-medium text-umber hover:bg-brass/90"
                >
                  {language === "hi" ? fest.ctaLabelHi : fest.ctaLabel}
                </Link>
                <Link
                  href={`/product/${fest.featuredProductSlug}`}
                  className="rounded-sm border border-stone bg-white px-5 py-2.5 text-xs font-medium text-umber hover:border-umber"
                >
                  View featured piece
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
