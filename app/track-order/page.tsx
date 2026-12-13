"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Clock, Package, Truck } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { useAppStore } from "@/store/useAppStore";

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const lastOrder = useAppStore((s) => s.lastOrder);
  const initialId = searchParams.get("id") || lastOrder?.orderId || "KA-495677";

  const [orderInput, setOrderInput] = useState(initialId);
  const [trackedId, setTrackedId] = useState(initialId);

  function handleTrack(e: React.FormEvent) {
    e.preventDefault();
    if (!orderInput.trim()) return;
    setTrackedId(orderInput.trim().toUpperCase());
  }

  const timeline = [
    {
      icon: CheckCircle2,
      title: "Order Received at Korba Studio",
      detail: "Verified item availability & packaging requirement.",
      done: true,
    },
    {
      icon: Package,
      title: "Quality Inspection & Foam Crating",
      detail: "Checked stone grain / brass lever mechanism and cushioned with double-wall foam.",
      done: true,
    },
    {
      icon: Truck,
      title: "In Transit via Insured Surface Partner",
      detail: "Dispatched from Sanjay Nagar, Korba (C.G. 495677).",
      done: false,
    },
    {
      icon: Clock,
      title: "Out for Doorstep Delivery",
      detail: "Courier shares OTP / delivery call prior to arrival.",
      done: false,
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Track Order" }]} />
      <h1 className="font-display text-3xl sm:text-4xl text-umber mb-3">Track Your Order</h1>
      <p className="text-sm text-umber-muted mb-8 max-w-[60ch]">
        Enter your Kritika Arts order ID (for example <code className="font-mono">KA-495677</code>) to
        view simulated dispatch progress from our Korba workshop.
      </p>

      <form onSubmit={handleTrack} className="flex flex-wrap gap-3 mb-10 max-w-md">
        <label htmlFor="track-order-id" className="sr-only">
          Order ID
        </label>
        <input
          id="track-order-id"
          type="text"
          value={orderInput}
          onChange={(e) => setOrderInput(e.target.value)}
          placeholder="KA-495677"
          className="flex-1 border border-stone bg-white px-3.5 py-2.5 text-sm text-umber"
        />
        <button
          type="submit"
          className="rounded-sm bg-brass px-5 py-2.5 text-sm font-medium text-umber hover:bg-brass/90"
        >
          Check status
        </button>
      </form>

      <div className="border border-stone bg-white/80 p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone pb-4">
          <div>
            <span className="text-xs text-umber-muted block">Order Reference</span>
            <span className="font-display text-2xl text-umber">#{trackedId}</span>
          </div>
          <span className="bg-tulsi-light text-tulsi px-3 py-1 text-xs font-medium">
            Estimated delivery: 3–5 working days
          </span>
        </div>

        <ol className="space-y-6">
          {timeline.map((step) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="flex items-start gap-4">
                <span
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                    step.done
                      ? "border-tulsi bg-tulsi text-marble"
                      : "border-stone bg-marble text-umber-muted"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-lg text-umber">{step.title}</h2>
                  <p className="text-sm text-umber-muted">{step.detail}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-4xl px-4 py-10">Loading tracker...</div>}>
      <TrackOrderContent />
    </Suspense>
  );
}
