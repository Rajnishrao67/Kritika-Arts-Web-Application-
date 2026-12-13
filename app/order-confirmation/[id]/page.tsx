"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { buildWhatsappUrl, formatInr } from "@/lib/format";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default function OrderConfirmationPage() {
  const params = useParams<{ id: string }>();
  const lastOrder = useAppStore((s) => s.lastOrder);
  const orderId = params.id;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Order Confirmation" },
        ]}
      />

      <div className="border border-stone bg-white/80 p-6 sm:p-10 space-y-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-7 w-7 text-tulsi shrink-0 mt-1" aria-hidden="true" />
          <div>
            <p className="text-xs font-medium text-tulsi">Order confirmed</p>
            <h1 className="font-display text-3xl text-umber mt-1">
              Thank you — Order #{orderId}
            </h1>
            <p className="mt-2 text-sm text-umber-muted max-w-[60ch]">
              We have recorded your order details locally and prepared your confirmation summary.
              Our Korba workshop dispatches verified stock within 24 hours (custom granite plates
              require 3–4 days for deep engraving).
            </p>
          </div>
        </div>

        {lastOrder && lastOrder.orderId === orderId && (
          <div className="grid grid-cols-1 gap-6 border-t border-stone pt-6 md:grid-cols-2 text-sm">
            <div className="space-y-2">
              <h2 className="font-display text-lg text-umber">Delivery &amp; Payment</h2>
              <p className="text-umber font-medium">{lastOrder.customer.fullName}</p>
              <p className="text-umber-muted">
                {lastOrder.customer.addressLine1}
                {lastOrder.customer.addressLine2 ? `, ${lastOrder.customer.addressLine2}` : ""}
                <br />
                {lastOrder.customer.city}, {lastOrder.customer.state} — {lastOrder.customer.pincode}
              </p>
              <p className="text-umber-muted">Phone: {lastOrder.customer.phone}</p>
              <p className="text-xs text-tulsi pt-1">
                {lastOrder.paymentStatus} · Ref: {lastOrder.paymentId}
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="font-display text-lg text-umber">Items Ordered</h2>
              <ul className="space-y-2">
                {lastOrder.items.map((item) => (
                  <li key={item.key} className="flex justify-between gap-2 text-umber">
                    <span>
                      {item.title} × {item.quantity}
                      {item.customization && (
                        <span className="block text-xs text-umber-muted">
                          Engraved: &ldquo;{item.customization.nameText}&rdquo; (
                          {item.customization.plateSize})
                        </span>
                      )}
                    </span>
                    <span className="font-medium shrink-0">
                      {formatInr(item.unitPrice * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-stone pt-2 flex justify-between font-semibold text-umber">
                <span>Total</span>
                <span>{formatInr(lastOrder.total)}</span>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-3 border-t border-stone pt-6">
          <Link
            href={`/track-order?id=${encodeURIComponent(orderId)}`}
            className="rounded-sm bg-umber px-5 py-2.5 text-sm font-medium text-marble hover:bg-umber/90"
          >
            Track this order
          </Link>
          <a
            href={buildWhatsappUrl(`Namaste Kritika Arts, sharing my order reference #${orderId}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-tulsi bg-tulsi-light px-5 py-2.5 text-sm font-medium text-tulsi"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Share on WhatsApp</span>
          </a>
          <Link
            href="/shop"
            className="rounded-sm border border-stone bg-marble px-5 py-2.5 text-sm font-medium text-umber"
          >
            Continue browsing
          </Link>
        </div>
      </div>
    </div>
  );
}
