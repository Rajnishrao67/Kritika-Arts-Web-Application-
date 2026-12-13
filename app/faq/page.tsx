import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Common questions about marble idols, brass Akhand Jyot diyas, Shilalekh engraving, and delivery.",
  alternates: { canonical: "/faq" },
};

const FAQS = [
  {
    q: "Are your marble idols solid Makrana stone or marble-powder cast?",
    a: "Our Makrana marble statues are carved from solid natural marble blocks—never hollow resin or stone-dust casts.",
  },
  {
    q: "How do I order a custom granite name plate in Hindi?",
    a: "Open the Customized Granite House Name Plate page, type your Hindi (Devanagari) or English text into the live customizer, pick a font and size, and either add directly to your basket or send the design on WhatsApp.",
  },
  {
    q: "When is shipping free across India?",
    a: "Standard insured delivery is free on all orders of ₹500 or above.",
  },
  {
    q: "Can I check out with Cash on Delivery (COD)?",
    a: "Yes. Both Cash on Delivery and UPI/Card (simulated Razorpay checkout in this storefront) are available at checkout.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 space-y-8">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
      <h1 className="font-display text-3xl sm:text-4xl text-umber">Frequently Asked Questions</h1>
      <div className="space-y-4">
        {FAQS.map((item) => (
          <div key={item.q} className="border border-stone bg-white/75 p-5">
            <h2 className="font-display text-xl text-umber">{item.q}</h2>
            <p className="mt-2 text-sm text-umber-muted leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
