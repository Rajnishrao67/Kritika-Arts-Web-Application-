"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import {
  calculateCartTotals,
  FREE_DELIVERY_THRESHOLD,
  validateCoupon,
} from "@/lib/pricing";
import { formatInr } from "@/lib/format";
import { getUiCopy } from "@/lib/catalog";

export function CartDrawer() {
  const open = useAppStore((s) => s.cartDrawerOpen);
  const setOpen = useAppStore((s) => s.setCartDrawerOpen);
  const cart = useAppStore((s) => s.cart);
  const couponCode = useAppStore((s) => s.couponCode);
  const setCouponCode = useAppStore((s) => s.setCouponCode);
  const updateQuantity = useAppStore((s) => s.updateQuantity);
  const removeFromCart = useAppStore((s) => s.removeFromCart);
  const orderNotes = useAppStore((s) => s.orderNotes);
  const setOrderNotes = useAppStore((s) => s.setOrderNotes);
  const language = useAppStore((s) => s.language);

  const [couponInput, setCouponInput] = useState(couponCode ?? "");
  const [couponMsg, setCouponMsg] = useState<string | null>(null);

  const t = getUiCopy(language).cart;
  const totals = calculateCartTotals(cart, couponCode, "standard");

  function handleApplyCoupon(e: React.FormEvent) {
    e.preventDefault();
    const res = validateCoupon(couponInput, totals.subtotal);
    if (!res.valid || !res.coupon) {
      setCouponMsg(res.error ?? "Invalid code");
      return;
    }
    setCouponCode(res.coupon.code);
    setCouponMsg(`Applied ${res.coupon.code} (${res.coupon.percentOff}% off)`);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-umber/50"
          onClick={() => setOpen(false)}
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={t.title}
            className="flex h-full w-full max-w-md flex-col bg-marble text-umber shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-stone px-5 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-brass-deep" aria-hidden="true" />
                <h2 className="font-display text-lg">
                  {t.title} ({totals.itemCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close cart drawer"
                className="p-1.5 text-umber-muted hover:text-umber"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Free delivery progress meter */}
            <div className="border-b border-stone bg-marble-warm px-5 py-3">
              <p className="text-xs text-umber mb-1.5">
                {totals.amountToFreeShipping === 0
                  ? t.freeShippingUnlocked
                  : `Add ${formatInr(totals.amountToFreeShipping)} more for free PAN-India delivery (threshold ₹${FREE_DELIVERY_THRESHOLD})`}
              </p>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone">
                <div
                  className="h-full bg-tulsi transition-all duration-300"
                  style={{ width: `${totals.freeShippingProgress}%` }}
                />
              </div>
            </div>

            {/* Cart items */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <p className="font-display text-lg text-umber mb-2">{t.empty}</p>
                  <p className="text-sm text-umber-muted mb-5 max-w-xs">
                    Explore our Makrana marble idols, brass Akhand Jyot lamps, or custom granite name plates.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setOpen(false)}
                    className="rounded-sm bg-brass px-5 py-2.5 text-sm font-medium text-umber hover:bg-brass/90"
                  >
                    {t.continueShopping}
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {cart.map((item) => (
                    <li
                      key={item.key}
                      className="flex gap-3.5 border-b border-stone/70 pb-4"
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={76}
                        height={76}
                        className="h-20 w-20 shrink-0 object-cover border border-stone bg-white"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/product/${item.slug}`}
                            onClick={() => setOpen(false)}
                            className="text-sm font-medium text-umber hover:underline line-clamp-2"
                          >
                            {item.title}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${item.title}`}
                            className="text-umber-muted hover:text-kumkum p-1"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                        <p className="text-xs text-umber-muted mt-0.5">{item.variantLabel}</p>

                        {item.customization && (
                          <div className="mt-1.5 rounded-sm border border-stone bg-white/70 px-2.5 py-1.5 text-[11px] text-umber">
                            <p className="font-medium">
                              Engraving: &ldquo;{item.customization.nameText}&rdquo;
                            </p>
                            {item.customization.line2Text && (
                              <p>Line 2: &ldquo;{item.customization.line2Text}&rdquo;</p>
                            )}
                            <p className="text-umber-muted">
                              {item.customization.plateSize}, {item.customization.fontChoice}, {item.customization.alignment}
                            </p>
                          </div>
                        )}

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center border border-stone bg-white">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="p-1.5 text-umber hover:bg-stone/40"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="px-2.5 text-xs font-medium">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="p-1.5 text-umber hover:bg-stone/40"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-umber">
                            {formatInr(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {cart.length > 0 && (
                <div className="mt-5 space-y-4">
                  {/* Coupon input */}
                  <form onSubmit={handleApplyCoupon} className="space-y-1.5">
                    <label htmlFor="drawer-coupon" className="text-xs font-medium text-umber flex items-center gap-1.5">
                      <Tag className="h-3.5 w-3.5 text-brass-deep" aria-hidden="true" />
                      <span>Coupon code (try WELCOME10)</span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="drawer-coupon"
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="WELCOME10"
                        className="flex-1 border border-stone bg-white px-3 py-1.5 text-sm text-umber"
                      />
                      <button
                        type="submit"
                        className="border border-umber px-3.5 py-1.5 text-xs font-medium text-umber hover:bg-umber hover:text-marble transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                    {couponMsg && (
                      <p className="text-xs text-tulsi">{couponMsg}</p>
                    )}
                    {couponCode && (
                      <div className="flex items-center justify-between text-xs text-tulsi">
                        <span>Active: {couponCode}</span>
                        <button
                          type="button"
                          onClick={() => {
                            setCouponCode(null);
                            setCouponInput("");
                            setCouponMsg(null);
                          }}
                          className="underline text-umber-muted"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </form>

                  {/* Order notes */}
                  <div>
                    <label htmlFor="drawer-notes" className="block text-xs font-medium text-umber mb-1">
                      Order / sankalp note (optional)
                    </label>
                    <textarea
                      id="drawer-notes"
                      rows={2}
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      placeholder="Gift message or delivery gate instructions..."
                      className="w-full border border-stone bg-white px-3 py-1.5 text-xs text-umber"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer totals */}
            {cart.length > 0 && (
              <div className="border-t border-stone bg-white/85 px-5 py-4 space-y-3">
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between text-umber-muted">
                    <span>{t.subtotal}</span>
                    <span>{formatInr(totals.subtotal)}</span>
                  </div>
                  {totals.couponDiscount > 0 && (
                    <div className="flex justify-between text-tulsi">
                      <span>{t.discount} ({totals.couponCode})</span>
                      <span>−{formatInr(totals.couponDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-umber-muted">
                    <span>{t.shipping}</span>
                    <span>{totals.shippingFee === 0 ? "Free" : formatInr(totals.shippingFee)}</span>
                  </div>
                  <div className="flex justify-between border-t border-stone pt-2 text-base font-semibold text-umber">
                    <span>{t.total}</span>
                    <span>{formatInr(totals.total)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href="/cart"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center rounded-sm border border-stone bg-marble py-2.5 text-sm font-medium text-umber hover:border-umber"
                  >
                    View Basket
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center rounded-sm bg-brass py-2.5 text-sm font-medium text-umber hover:bg-brass/90"
                  >
                    {t.checkout}
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
