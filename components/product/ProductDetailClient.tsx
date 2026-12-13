"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import type { ProductDocument } from "@/lib/catalog";
import { ProductGallery } from "./ProductGallery";
import { NamePlateCustomizer } from "./NamePlateCustomizer";
import { ProductCard } from "./ProductCard";
import { PortableTextBlocks } from "@/components/ui/PortableTextBlocks";
import { formatInr } from "@/lib/format";
import { estimateDeliveryByPin } from "@/lib/validation";
import type { NamePlateCustomization } from "@/lib/pricing";
import { useAppStore } from "@/store/useAppStore";

type TabId = "description" | "specs" | "care" | "reviews" | "faq";

export function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: ProductDocument;
  relatedProducts: ProductDocument[];
}) {
  const router = useRouter();
  const addToCart = useAppStore((s) => s.addToCart);
  const toggleWishlist = useAppStore((s) => s.toggleWishlist);
  const wishlist = useAppStore((s) => s.wishlist);

  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<TabId>("description");
  const [addedConfirm, setAddedConfirm] = useState(false);

  const [pincode, setPincode] = useState("");
  const [pinResult, setPinResult] = useState<ReturnType<typeof estimateDeliveryByPin> | null>(null);

  const [customization, setCustomization] = useState<NamePlateCustomization>({
    nameText: "Sharma Nivas",
    line2Text: "Plot 16, Sanjay Nagar",
    fontChoice: "marcellus",
    plateSize: "12×15 inch",
    alignment: "center",
  });

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const isWishlisted = wishlist.includes(product._id);
  const savings = activeVariant.mrp - activeVariant.price;

  function handlePlateSizeSync(plateSize: NamePlateCustomization["plateSize"]) {
    if (plateSize === "12×15 inch") setSelectedVariantId("plate-12x15");
    else if (plateSize === "14×18 inch") setSelectedVariantId("plate-14x18");
    else setSelectedVariantId("plate-18x24");
  }

  function handleVariantClick(variantId: string) {
    setSelectedVariantId(variantId);
    if (product.isCustomizableNamePlate) {
      if (variantId === "plate-12x15") {
        setCustomization((c) => ({ ...c, plateSize: "12×15 inch" }));
      } else if (variantId === "plate-14x18") {
        setCustomization((c) => ({ ...c, plateSize: "14×18 inch" }));
      } else {
        setCustomization((c) => ({ ...c, plateSize: "18×24 inch" }));
      }
    }
  }

  function handleAdd(openDrawer: boolean) {
    addToCart(
      {
        productId: product._id,
        slug: product.slug.current,
        title: product.shortTitle,
        image: product.images[0].src,
        variantId: activeVariant.id,
        variantLabel: activeVariant.label,
        unitPrice: activeVariant.price,
        unitMrp: activeVariant.mrp,
        customization: product.isCustomizableNamePlate ? customization : undefined,
      },
      quantity,
      openDrawer
    );
    setAddedConfirm(true);
    setTimeout(() => setAddedConfirm(false), 1800);
  }

  function handleBuyNow() {
    handleAdd(false);
    router.push("/checkout");
  }

  function handleCheckPin(e: React.FormEvent) {
    e.preventDefault();
    setPinResult(estimateDeliveryByPin(pincode));
  }

  return (
    <div className="space-y-16 pb-20 lg:pb-12">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <ProductGallery
            images={product.images}
            title={product.title}
            frameShape={product.frameShape}
          />
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-umber-muted">
              <span>{product.material}</span>
              <span>SKU: {product.sku}</span>
              <span className="inline-flex items-center gap-1 text-umber font-medium">
                <Star className="h-3.5 w-3.5 fill-brass text-brass" aria-hidden="true" />
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            <h1 className="mt-2 font-display text-3xl sm:text-4xl text-umber leading-tight">
              {product.title}
            </h1>
          </div>

          <div className="border-y border-stone py-4 flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-semibold text-umber">
              {formatInr(activeVariant.price)}
            </span>
            <span className="text-base text-umber-muted line-through">
              {formatInr(activeVariant.mrp)}
            </span>
            {savings > 0 && (
              <span className="bg-kumkum px-2.5 py-0.5 text-xs font-medium text-marble">
                Save {formatInr(savings)} ({product.discountPercent}%)
              </span>
            )}
            <span className="ml-auto text-xs font-medium text-tulsi">
              {activeVariant.stock > 0
                ? `In stock (${activeVariant.stock} ready)`
                : "Made to order"}
            </span>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-umber">Select size / option</p>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((variant) => (
                <button
                  key={variant._key}
                  type="button"
                  onClick={() => handleVariantClick(variant.id)}
                  aria-pressed={activeVariant.id === variant.id}
                  className={`border px-3.5 py-2 text-xs font-medium transition-colors ${
                    activeVariant.id === variant.id
                      ? "border-umber bg-umber text-marble"
                      : "border-stone bg-white text-umber hover:border-brass-deep"
                  }`}
                >
                  {variant.label}
                </button>
              ))}
            </div>
          </div>

          {product.isCustomizableNamePlate && (
            <NamePlateCustomizer
              value={customization}
              onChange={setCustomization}
              onSizeChange={handlePlateSizeSync}
            />
          )}

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center border border-stone bg-white h-11">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3 h-full text-umber hover:bg-stone/40"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="px-4 text-sm font-medium">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="px-3 h-full text-umber hover:bg-stone/40"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleAdd(true)}
                className="flex-1 min-w-[180px] h-11 inline-flex items-center justify-center gap-2 rounded-sm bg-brass px-6 text-sm font-medium text-umber hover:bg-brass/90 transition-colors"
              >
                <AnimatePresence mode="wait">
                  {addedConfirm ? (
                    <motion.span
                      key="added"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Added to basket</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="add"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="inline-flex items-center gap-2"
                    >
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      <span>Add to basket</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="h-11 rounded-sm bg-umber px-6 text-sm font-medium text-marble hover:bg-umber/90 transition-colors"
              >
                Buy now
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product._id)}
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                className={`h-11 w-11 inline-flex items-center justify-center border transition-colors ${
                  isWishlisted
                    ? "border-kumkum bg-white text-kumkum"
                    : "border-stone bg-white text-umber hover:border-umber"
                }`}
              >
                <Heart className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`} aria-hidden="true" />
              </button>
            </div>
          </div>

          <ul className="space-y-2 border border-stone bg-white/65 p-4 text-sm text-umber">
            {product.highlights.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2">
                <Check className="h-4 w-4 text-tulsi shrink-0 mt-0.5" aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="border border-stone bg-marble-warm p-4 space-y-2.5">
            <form onSubmit={handleCheckPin} className="flex flex-wrap items-center gap-2">
              <label htmlFor="pin-check" className="text-xs font-medium text-umber flex items-center gap-1.5 mr-2">
                <Truck className="h-4 w-4 text-tulsi" aria-hidden="true" />
                <span>Check delivery by PIN code:</span>
              </label>
              <input
                id="pin-check"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="e.g. 495677"
                className="w-32 border border-stone bg-white px-3 py-1.5 text-sm text-umber"
              />
              <button
                type="submit"
                className="border border-umber px-3.5 py-1.5 text-xs font-medium text-umber hover:bg-umber hover:text-marble transition-colors"
              >
                Check
              </button>
            </form>
            {pinResult && (
              <p className={`text-xs ${pinResult.valid ? "text-tulsi" : "text-kumkum"}`}>
                {pinResult.message}
              </p>
            )}
            <p className="text-xs text-umber-muted flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-tulsi shrink-0" aria-hidden="true" />
              <span>{product.shippingNote}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Detail Tabs */}
      <section aria-label="Product details" className="border-t border-stone pt-10">
        <div role="tablist" className="flex flex-wrap gap-2 border-b border-stone pb-3">
          {(
            [
              ["description", "Description"],
              ["specs", "Specifications"],
              ["care", "Care & Box Contents"],
              ["reviews", `Reviews (${product.reviews.length})`],
              ["faq", "FAQ"],
            ] as [TabId, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              onClick={() => setActiveTab(id)}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === id
                  ? "bg-umber text-marble"
                  : "bg-white/70 text-umber hover:bg-stone/40"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="pt-6 max-w-4xl">
          {activeTab === "description" && (
            <PortableTextBlocks blocks={product.description} />
          )}

          {activeTab === "specs" && (
            <dl className="divide-y divide-stone border border-stone bg-white/75">
              <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-3 text-sm">
                <dt className="font-medium text-umber">Selected Variant</dt>
                <dd className="sm:col-span-2 text-umber-muted">
                  {activeVariant.label} ({activeVariant.dimensions}, {activeVariant.weight})
                </dd>
              </div>
              {product.specs.map((row) => (
                <div key={row._key} className="grid grid-cols-1 sm:grid-cols-3 px-4 py-3 text-sm">
                  <dt className="font-medium text-umber">{row.label}</dt>
                  <dd className="sm:col-span-2 text-umber-muted">{row.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {activeTab === "care" && (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="space-y-3">
                <h3 className="font-display text-xl text-umber">Care instructions</h3>
                <ul className="space-y-2 text-sm text-umber-muted list-disc pl-5">
                  {product.careInstructions.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="font-display text-xl text-umber">What&apos;s in the box</h3>
                <ul className="space-y-2 text-sm text-umber-muted list-disc pl-5">
                  {product.whatsInTheBox.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-4">
              {product.reviews.map((rev) => (
                <article key={rev._key} className="border border-stone bg-white/75 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-umber">
                      {rev.author} — {rev.city}
                    </span>
                    <span className="text-umber-muted">{rev.date}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-1">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-brass text-brass" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="mt-2.5 text-sm text-umber-muted leading-relaxed">{rev.comment}</p>
                </article>
              ))}
            </div>
          )}

          {activeTab === "faq" && (
            <div className="space-y-4">
              {product.faqs.map((faq) => (
                <div key={faq._key} className="border border-stone bg-white/75 p-5">
                  <h3 className="font-display text-lg text-umber">{faq.question}</h3>
                  <p className="mt-2 text-sm text-umber-muted leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="border-t border-stone pt-10">
          <h2 className="font-display text-2xl text-umber mb-6">Often paired together</h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel._id} product={rel} />
            ))}
          </div>
        </section>
      )}

      <div className="fixed bottom-0 inset-x-0 z-30 border-t border-stone bg-marble/95 backdrop-blur-sm px-4 py-3 flex items-center justify-between gap-3 lg:hidden">
        <div>
          <p className="text-xs text-umber-muted truncate max-w-[160px]">{product.shortTitle}</p>
          <p className="text-base font-semibold text-umber">{formatInr(activeVariant.price)}</p>
        </div>
        <button
          type="button"
          onClick={() => handleAdd(true)}
          className="rounded-sm bg-brass px-5 py-2.5 text-sm font-medium text-umber"
        >
          Add to basket
        </button>
      </div>
    </div>
  );
}
