"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Minus, Plus, Tag, Trash2 } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import {
  calculateCartTotals,
  FREE_DELIVERY_THRESHOLD,
  validateCoupon,
} from "@/lib/pricing";
import { formatInr } from "@/lib/format";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default function CartPage() {
  const cart = useAppStore((s) => s.cart);
  const couponCode = useAppStore((s) => s.couponCode);
  const setCouponCode = useAppStore((s) => s.setCouponCode);
  const updateQuantity = useAppStore((s) => s.updateQuantity);
  const removeFromCart = useAppStore((s) => s.removeFromCart);
  const orderNotes = useAppStore((s) => s.orderNotes);
  const setOrderNotes = useAppStore((s) => s.setOrderNotes);

  const [couponInput, setCouponInput] = useState(couponCode ?? "");
  const [couponMsg, setCouponMsg] = useState<string | null>(null);

  const totals = calculateCartTotals(cart, couponCode, "standard");

  function handleApplyCoupon(e: React.FormEvent) {
    e.preventDefault();
    const res = validateCoupon(couponInput, totals.subtotal);
    if (!res.valid || !res.coupon) {
      setCouponMsg(res.error ?? "Invalid coupon code");
      return;
    }
    setCouponCode(res.coupon.code);
    setCouponMsg(`Applied ${res.coupon.code} (${res.coupon.percentOff}% off)`);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Basket" }]} />
      <h1 className="font-display text-3xl sm:text-4xl text-umber mb-8">Your Sanctum Basket</h1>

      {cart.length === 0 ? (
        <div className="border border-stone bg-white/65 p-10 max-w-xl">
          <h2 className="font-display text-2xl text-umber">Your basket is empty</h2>
          <p className="mt-2 text-sm text-umber-muted">
            Browse our handcrafted Makrana marble idols, pure brass Akhand Jyot lamps, or design a
            granite house name plate.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-block rounded-sm bg-brass px-5 py-2.5 text-sm font-medium text-umber"
          >
            Browse offerings
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-5">
            {/* Free shipping meter */}
            <div className="border border-stone bg-marble-warm p-4">
              <p className="text-sm text-umber mb-2">
                {totals.amountToFreeShipping === 0
                  ? `Free PAN-India delivery unlocked (orders over ₹${FREE_DELIVERY_THRESHOLD}).`
                  : `Add ${formatInr(totals.amountToFreeShipping)} more to unlock free PAN-India delivery.`}
              </p>
              <div className="h-2 w-full overflow-hidden rounded-full bg-stone">
                <div
                  className="h-full bg-tulsi transition-all"
                  style={{ width: `${totals.freeShippingProgress}%` }}
                />
              </div>
            </div>

            <div className="divide-y divide-stone border border-stone bg-white/75">
              {cart.map((item) => (
                <div key={item.key} className="flex flex-col sm:flex-row gap-4 p-5">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={96}
                    height={96}
                    className="h-24 w-24 shrink-0 object-cover border border-stone bg-white"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          href={`/product/${item.slug}`}
                          className="font-display text-lg text-umber hover:text-brass-deep"
                        >
                          {item.title}
                        </Link>
                        <p className="text-xs text-umber-muted mt-0.5">{item.variantLabel}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.title}`}
                        className="text-umber-muted hover:text-kumkum p-1"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    {item.customization && (
                      <div className="mt-2 border border-stone bg-marble/70 p-2.5 text-xs text-umber">
                        <p className="font-medium">
                          Custom Granite Engraving: &ldquo;{item.customization.nameText}&rdquo;
                        </p>
                        {item.customization.line2Text && (
                          <p>Line 2: &ldquo;{item.customization.line2Text}&rdquo;</p>
                        )}
                        <p className="text-umber-muted">
                          {item.customization.plateSize} · {item.customization.fontChoice} ·{" "}
                          {item.customization.alignment}
                        </p>
                      </div>
                    )}

                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center border border-stone bg-marble">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="p-2 text-umber hover:bg-stone/40"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="px-3 text-sm font-medium">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="p-2 text-umber hover:bg-stone/40"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="text-base font-semibold text-umber">
                        {formatInr(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <label htmlFor="cart-notes" className="block text-sm font-medium text-umber mb-1.5">
                Order notes or engraving remarks
              </label>
              <textarea
                id="cart-notes"
                rows={3}
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                placeholder="Any delivery timing or gift wrapping instructions..."
                className="w-full border border-stone bg-white p-3 text-sm text-umber"
              />
            </div>
          </div>

          {/* Summary sidebar */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="border border-stone bg-white/85 p-6 space-y-4">
              <h2 className="font-display text-xl text-umber">Order Summary</h2>

              <form onSubmit={handleApplyCoupon} className="space-y-2 border-b border-stone pb-4">
                <label htmlFor="cart-coupon" className="text-xs font-medium text-umber flex items-center gap-1.5">
                  <Tag className="h-3.5 w-3.5 text-brass-deep" aria-hidden="true" />
                  <span>Promo code (use WELCOME10 for 10% off)</span>
                </label>
                <div className="flex gap-2">
                  <input
                    id="cart-coupon"
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="WELCOME10"
                    className="flex-1 border border-stone bg-marble px-3 py-2 text-sm text-umber"
                  />
                  <button
                    type="submit"
                    className="border border-umber px-4 py-2 text-xs font-medium text-umber hover:bg-umber hover:text-marble transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {couponMsg && <p className="text-xs text-tulsi">{couponMsg}</p>}
              </form>

              <dl className="space-y-2 text-sm">
                <div className="flex justify-between text-umber-muted">
                  <dt>Subtotal ({totals.itemCount} items)</dt>
                  <dd>{formatInr(totals.subtotal)}</dd>
                </div>
                {totals.couponDiscount > 0 && (
                  <div className="flex justify-between text-tulsi">
                    <dt>Coupon ({totals.couponCode})</dt>
                    <dd>−{formatInr(totals.couponDiscount)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-umber-muted">
                  <dt>Standard Shipping</dt>
                  <dd>{totals.shippingFee === 0 ? "Free" : formatInr(totals.shippingFee)}</dd>
                </div>
                <div className="flex justify-between border-t border-stone pt-3 text-lg font-semibold text-umber">
                  <dt>Total</dt>
                  <dd>{formatInr(totals.total)}</dd>
                </div>
              </dl>

              <Link
                href="/checkout"
                className="block w-full rounded-sm bg-brass py-3 text-center text-sm font-medium text-umber hover:bg-brass/90 transition-colors"
              >
                Proceed to checkout
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
