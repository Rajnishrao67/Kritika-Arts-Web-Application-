import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Shipping & Delivery",
  description: "PAN-India insured dispatch, free delivery from ₹500, and stone crating details.",
  alternates: { canonical: "/shipping-delivery" },
};

export default function ShippingDeliveryPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 space-y-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Shipping & Delivery" }]} />
      <h1 className="font-display text-3xl sm:text-4xl text-umber">Shipping &amp; Delivery</h1>
      <div className="space-y-4 max-w-[68ch] text-base text-umber-muted leading-relaxed">
        <p>
          Orders totaling ₹500 or above qualify for complimentary standard PAN-India delivery.
          Orders below ₹500 carry a flat ₹75 standard shipping charge. Priority air dispatch is
          available at checkout for ₹175.
        </p>
        <h2 className="font-display text-2xl text-umber pt-2">Dispatch timelines</h2>
        <p>
          Ready-to-ship brassware, Makrana marble idols, and malas dispatch within 24 working hours
          from Korba, Chhattisgarh. Custom-engraved granite Shilalekh name plates require 3–4 working
          days for carving and weatherproof gold-finish curing.
        </p>
        <h2 className="font-display text-2xl text-umber pt-2">Protective crating</h2>
        <p>
          Stone idols and borosilicate glass diya domes are wrapped in multi-layer bubble cushioning
          inside custom-fitted high-density foam boxes.
        </p>
      </div>
    </div>
  );
}
