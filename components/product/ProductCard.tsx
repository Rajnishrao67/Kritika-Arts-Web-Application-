"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { type ProductDocument, portableTextToPlain } from "@/lib/catalog";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { formatInr } from "@/lib/format";
import { useAppStore } from "@/store/useAppStore";

export function ProductCard({
  product,
  layout = "grid",
}: {
  product: ProductDocument;
  layout?: "grid" | "list";
}) {
  const wishlist = useAppStore((s) => s.wishlist);
  const toggleWishlist = useAppStore((s) => s.toggleWishlist);
  const addToCart = useAppStore((s) => s.addToCart);
  const isWishlisted = wishlist.includes(product._id);

  const primaryImage = product.images[0];
  const slug = product.slug.current;
  const plainDesc = portableTextToPlain(product.description)[0] ?? "";

  function handleQuickAdd() {
    const defaultVariant = product.variants[0];
    addToCart(
      {
        productId: product._id,
        slug,
        title: product.shortTitle,
        image: primaryImage.src,
        variantId: defaultVariant.id,
        variantLabel: defaultVariant.label,
        unitPrice: defaultVariant.price,
        unitMrp: defaultVariant.mrp,
      },
      1,
      true
    );
  }

  if (layout === "list") {
    return (
      <article className="flex flex-col sm:flex-row gap-5 border border-stone bg-white/75 p-4">
        <Link href={`/product/${slug}`} className="sm:w-52 shrink-0 block">
          <ArchFrame shape={product.frameShape} className="aspect-square">
            <Image
              src={primaryImage.src}
              alt={primaryImage.alt || product.title}
              fill
              sizes="(max-width: 640px) 100vw, 208px"
              placeholder={primaryImage.blurDataURL ? "blur" : "empty"}
              blurDataURL={primaryImage.blurDataURL}
              className="object-cover"
            />
          </ArchFrame>
        </Link>
        <div className="flex flex-1 flex-col justify-between gap-3">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-umber-muted">{product.material}</span>
              <span className="inline-flex items-center gap-1 text-xs text-umber">
                <Star className="h-3.5 w-3.5 fill-brass text-brass" aria-hidden="true" />
                {product.rating} ({product.reviewCount})
              </span>
            </div>
            <h3 className="mt-1 font-display text-xl text-umber">
              <Link href={`/product/${slug}`} className="hover:text-brass-deep">
                {product.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm text-umber-muted max-w-[64ch] line-clamp-2">
              {plainDesc}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone/60">
            <div className="flex items-baseline gap-2.5">
              <span className="text-lg font-semibold text-umber">{formatInr(product.price)}</span>
              <span className="text-xs text-umber-muted line-through">{formatInr(product.mrp)}</span>
              <span className="text-xs font-medium text-kumkum">{product.discountPercent}% off</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleWishlist(product._id)}
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                className={`p-2 border ${
                  isWishlisted ? "border-kumkum text-kumkum" : "border-stone text-umber-muted hover:text-umber"
                }`}
              >
                <Heart className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`} aria-hidden="true" />
              </button>
              {product.isCustomizableNamePlate ? (
                <Link
                  href={`/product/${slug}`}
                  className="bg-brass px-4 py-2 text-xs font-medium text-umber hover:bg-brass/90"
                >
                  Customize plate
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  className="inline-flex items-center gap-1.5 bg-brass px-4 py-2 text-xs font-medium text-umber hover:bg-brass/90"
                >
                  <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add to basket</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  const aspectClass =
    product.frameShape === "tall" || product.frameShape === "arch"
      ? "aspect-[4/5]"
      : "aspect-square";

  return (
    <article className="group flex flex-col justify-between">
      <div>
        <div className="relative">
          <Link href={`/product/${slug}`} className="block">
            <ArchFrame shape={product.frameShape} className={aspectClass}>
              <Image
                src={primaryImage.src}
                alt={primaryImage.alt || product.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                placeholder={primaryImage.blurDataURL ? "blur" : "empty"}
                blurDataURL={primaryImage.blurDataURL}
                className="object-cover"
              />
            </ArchFrame>
          </Link>
          <button
            type="button"
            onClick={() => toggleWishlist(product._id)}
            aria-label={isWishlisted ? `Remove ${product.shortTitle} from wishlist` : `Save ${product.shortTitle} to wishlist`}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-marble/90 border border-stone text-umber hover:border-brass-deep"
          >
            <Heart
              className={`h-4 w-4 ${isWishlisted ? "fill-kumkum text-kumkum" : ""}`}
              aria-hidden="true"
            />
          </button>
          {product.discountPercent > 0 && (
            <span className="absolute left-3 bottom-3 bg-kumkum px-2 py-0.5 text-[11px] font-medium text-marble">
              Save {product.discountPercent}%
            </span>
          )}
        </div>

        <div className="mt-3.5 space-y-1">
          <div className="flex items-center justify-between text-xs text-umber-muted">
            <span>{product.material}</span>
            <span className="inline-flex items-center gap-1 text-umber">
              <Star className="h-3 w-3 fill-brass text-brass" aria-hidden="true" />
              {product.rating}
            </span>
          </div>
          <h3 className="font-display text-lg text-umber leading-snug">
            <Link href={`/product/${slug}`} className="hover:text-brass-deep transition-colors">
              {product.shortTitle}
            </Link>
          </h3>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-stone/70 pt-3">
        <div className="flex items-baseline gap-2">
          <span className="text-base font-semibold text-umber">{formatInr(product.price)}</span>
          <span className="text-xs text-umber-muted line-through">{formatInr(product.mrp)}</span>
        </div>
        {product.isCustomizableNamePlate ? (
          <Link
            href={`/product/${slug}`}
            className="text-xs font-medium text-brass-deep underline underline-offset-4 hover:text-umber"
          >
            Customize
          </Link>
        ) : (
          <button
            type="button"
            onClick={handleQuickAdd}
            className="rounded-sm bg-brass px-3 py-1.5 text-xs font-medium text-umber hover:bg-brass/90 transition-colors"
          >
            Add
          </button>
        )}
      </div>
    </article>
  );
}
