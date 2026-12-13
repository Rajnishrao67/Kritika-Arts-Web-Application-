"use client";

import Link from "next/link";
import { useAppStore } from "@/store/useAppStore";
import { getProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default function WishlistPage() {
  const wishlist = useAppStore((s) => s.wishlist);
  const allProducts = getProducts();
  const savedProducts = allProducts.filter((p) => wishlist.includes(p._id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Wishlist" }]} />
      <h1 className="font-display text-3xl sm:text-4xl text-umber mb-8">Saved Offerings</h1>

      {savedProducts.length === 0 ? (
        <div className="border border-stone bg-white/70 p-10 max-w-xl">
          <h2 className="font-display text-2xl text-umber">No saved pieces yet</h2>
          <p className="mt-2 text-sm text-umber-muted">
            Tap the heart icon on any idol, brass lamp, mala, or granite name plate to keep it here.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-block rounded-sm bg-brass px-5 py-2.5 text-sm font-medium text-umber"
          >
            Browse offerings
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {savedProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
