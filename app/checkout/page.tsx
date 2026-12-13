"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { calculateCartTotals } from "@/lib/pricing";
import { checkoutSchema, type CheckoutFormValues } from "@/lib/validation";
import { processPayment } from "@/lib/payments";
import { formatInr } from "@/lib/format";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default function CheckoutPage() {
  const router = useRouter();
  const cart = useAppStore((s) => s.cart);
  const couponCode = useAppStore((s) => s.couponCode);
  const orderNotes = useAppStore((s) => s.orderNotes);
  const clearCart = useAppStore((s) => s.clearCart);
  const setLastOrder = useAppStore((s) => s.setLastOrder);

  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      shippingMethod: "standard",
      paymentMethod: "cod",
      state: "Chhattisgarh",
      orderNotes: orderNotes || "",
    },
  });

  const shippingMethod = watch("shippingMethod");
  const totals = calculateCartTotals(cart, couponCode, shippingMethod);

  async function onSubmit(values: CheckoutFormValues) {
    if (cart.length === 0) return;
    setSubmitting(true);

    const orderId = `KA-${Date.now().toString().slice(-6)}`;
    const payment = await processPayment({
      orderId,
      amountInr: totals.total,
      customerName: values.fullName,
      customerEmail: values.email,
      customerPhone: values.phone,
      method: values.paymentMethod,
    });

    setLastOrder({
      orderId,
      createdAt: payment.timestamp,
      items: cart,
      subtotal: totals.subtotal,
      couponCode: totals.couponCode,
      couponDiscount: totals.couponDiscount,
      shippingFee: totals.shippingFee,
      total: totals.total,
      paymentMethod: values.paymentMethod,
      paymentStatus: payment.providerLabel,
      paymentId: payment.paymentId,
      customer: {
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        addressLine1: values.addressLine1,
        addressLine2: values.addressLine2,
        city: values.city,
        state: values.state,
        pincode: values.pincode,
      },
    });

    clearCart();
    router.push(`/order-confirmation/${orderId}`);
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Checkout" }]} />
        <div className="border border-stone bg-white/75 p-8">
          <h1 className="font-display text-3xl text-umber">No items in checkout</h1>
          <p className="mt-2 text-sm text-umber-muted">
            Add an idol, lamp, mala, or granite name plate before checking out.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-block rounded-sm bg-brass px-5 py-2.5 text-sm font-medium text-umber"
          >
            Browse offerings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Basket", href: "/cart" },
          { label: "Checkout" },
        ]}
      />
      <h1 className="font-display text-3xl sm:text-4xl text-umber mb-8">Guest Checkout</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-8">
          {/* Address section */}
          <section className="border border-stone bg-white/75 p-6 space-y-4">
            <h2 className="font-display text-xl text-umber">Delivery address</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className="block text-xs font-medium text-umber mb-1">
                  Full name
                </label>
                <input
                  id="fullName"
                  {...register("fullName")}
                  className="w-full border border-stone bg-marble px-3 py-2 text-sm text-umber"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-kumkum">{errors.fullName.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-medium text-umber mb-1">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email")}
                  className="w-full border border-stone bg-marble px-3 py-2 text-sm text-umber"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-kumkum">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-medium text-umber mb-1">
                  10-digit mobile / WhatsApp number
                </label>
                <input
                  id="phone"
                  type="tel"
                  maxLength={10}
                  {...register("phone")}
                  placeholder="9425224572"
                  className="w-full border border-stone bg-marble px-3 py-2 text-sm text-umber"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-kumkum">{errors.phone.message}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="addressLine1" className="block text-xs font-medium text-umber mb-1">
                  House no., building, street
                </label>
                <input
                  id="addressLine1"
                  {...register("addressLine1")}
                  className="w-full border border-stone bg-marble px-3 py-2 text-sm text-umber"
                />
                {errors.addressLine1 && (
                  <p className="mt-1 text-xs text-kumkum">{errors.addressLine1.message}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="addressLine2" className="block text-xs font-medium text-umber mb-1">
                  Landmark / colony (optional)
                </label>
                <input
                  id="addressLine2"
                  {...register("addressLine2")}
                  className="w-full border border-stone bg-marble px-3 py-2 text-sm text-umber"
                />
              </div>

              <div>
                <label htmlFor="city" className="block text-xs font-medium text-umber mb-1">
                  City / Town
                </label>
                <input
                  id="city"
                  {...register("city")}
                  className="w-full border border-stone bg-marble px-3 py-2 text-sm text-umber"
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-kumkum">{errors.city.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="state" className="block text-xs font-medium text-umber mb-1">
                  State
                </label>
                <input
                  id="state"
                  {...register("state")}
                  className="w-full border border-stone bg-marble px-3 py-2 text-sm text-umber"
                />
                {errors.state && (
                  <p className="mt-1 text-xs text-kumkum">{errors.state.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="pincode" className="block text-xs font-medium text-umber mb-1">
                  PIN code (6 digits)
                </label>
                <input
                  id="pincode"
                  inputMode="numeric"
                  maxLength={6}
                  {...register("pincode")}
                  placeholder="495677"
                  className="w-full border border-stone bg-marble px-3 py-2 text-sm text-umber"
                />
                {errors.pincode && (
                  <p className="mt-1 text-xs text-kumkum">{errors.pincode.message}</p>
                )}
              </div>
            </div>
          </section>

          {/* Shipping method */}
          <section className="border border-stone bg-white/75 p-6 space-y-3">
            <h2 className="font-display text-xl text-umber">Shipping method</h2>
            <label className="flex items-start justify-between gap-3 border border-stone bg-marble p-3.5 cursor-pointer">
              <div className="flex items-start gap-2.5">
                <input
                  type="radio"
                  value="standard"
                  {...register("shippingMethod")}
                  className="mt-1 accent-umber"
                />
                <div>
                  <span className="text-sm font-medium text-umber block">
                    Insured Standard Surface Delivery (4–6 days)
                  </span>
                  <span className="text-xs text-umber-muted">
                    Free on orders ₹500 and above
                  </span>
                </div>
              </div>
              <span className="text-sm font-medium text-umber">
                {totals.subtotal >= 500 ? "Free" : "₹75"}
              </span>
            </label>

            <label className="flex items-start justify-between gap-3 border border-stone bg-marble p-3.5 cursor-pointer">
              <div className="flex items-start gap-2.5">
                <input
                  type="radio"
                  value="express"
                  {...register("shippingMethod")}
                  className="mt-1 accent-umber"
                />
                <div>
                  <span className="text-sm font-medium text-umber block">
                    Priority Air Dispatch (2–3 days)
                  </span>
                  <span className="text-xs text-umber-muted">
                    Expedited courier with foam crating
                  </span>
                </div>
              </div>
              <span className="text-sm font-medium text-umber">₹175</span>
            </label>
          </section>

          {/* Payment options */}
          <section className="border border-stone bg-white/75 p-6 space-y-3">
            <h2 className="font-display text-xl text-umber">Payment method</h2>
            <label className="flex items-start gap-2.5 border border-stone bg-marble p-3.5 cursor-pointer">
              <input
                type="radio"
                value="cod"
                {...register("paymentMethod")}
                className="mt-1 accent-umber"
              />
              <div>
                <span className="text-sm font-medium text-umber block">
                  Cash on Delivery (COD)
                </span>
                <span className="text-xs text-umber-muted">
                  Pay in cash or UPI upon delivery at your doorstep
                </span>
              </div>
            </label>

            <label className="flex items-start gap-2.5 border border-stone bg-marble p-3.5 cursor-pointer">
              <input
                type="radio"
                value="razorpay"
                {...register("paymentMethod")}
                className="mt-1 accent-umber"
              />
              <div>
                <span className="text-sm font-medium text-umber block">
                  UPI / Debit or Credit Card (Mocked Razorpay)
                </span>
                <span className="text-xs text-umber-muted">
                  Simulated Razorpay sandbox gateway — no live charge is processed
                </span>
              </div>
            </label>
          </section>
        </div>

        {/* Order Summary */}
        <aside className="lg:col-span-5">
          <div className="border border-stone bg-white/85 p-6 space-y-5 sticky top-28">
            <h2 className="font-display text-xl text-umber">Order Summary</h2>

            <ul className="divide-y divide-stone text-sm">
              {cart.map((item) => (
                <li key={item.key} className="py-3 space-y-1">
                  <div className="flex justify-between gap-2">
                    <span className="font-medium text-umber">
                      {item.title} × {item.quantity}
                    </span>
                    <span className="font-medium text-umber shrink-0">
                      {formatInr(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                  <p className="text-xs text-umber-muted">{item.variantLabel}</p>
                  {item.customization && (
                    <div className="mt-1 rounded-sm border border-stone bg-marble px-2.5 py-1.5 text-xs text-umber">
                      <p>Engraving: &ldquo;{item.customization.nameText}&rdquo;</p>
                      {item.customization.line2Text && (
                        <p>Line 2: &ldquo;{item.customization.line2Text}&rdquo;</p>
                      )}
                      <p className="text-umber-muted">
                        {item.customization.plateSize} · {item.customization.fontChoice} ·{" "}
                        {item.customization.alignment}
                      </p>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <dl className="space-y-2 border-t border-stone pt-4 text-sm">
              <div className="flex justify-between text-umber-muted">
                <dt>Subtotal</dt>
                <dd>{formatInr(totals.subtotal)}</dd>
              </div>
              {totals.couponDiscount > 0 && (
                <div className="flex justify-between text-tulsi">
                  <dt>Discount ({totals.couponCode})</dt>
                  <dd>−{formatInr(totals.couponDiscount)}</dd>
                </div>
              )}
              <div className="flex justify-between text-umber-muted">
                <dt>Shipping</dt>
                <dd>{totals.shippingFee === 0 ? "Free" : formatInr(totals.shippingFee)}</dd>
              </div>
              <div className="flex justify-between border-t border-stone pt-3 text-lg font-semibold text-umber">
                <dt>Total Payable</dt>
                <dd>{formatInr(totals.total)}</dd>
              </div>
            </dl>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-sm bg-brass py-3 text-sm font-medium text-umber hover:bg-brass/90 disabled:opacity-60 transition-colors"
            >
              {submitting ? "Confirming order..." : `Place order (${formatInr(totals.total)})`}
            </button>

            <p className="flex items-center gap-1.5 text-xs text-umber-muted">
              <ShieldCheck className="h-4 w-4 text-tulsi shrink-0" aria-hidden="true" />
              <span>Insured packing from Korba, Chhattisgarh.</span>
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
