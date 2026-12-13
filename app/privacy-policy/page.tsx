import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Kritika Arts handles order, delivery, and custom engraving details.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 space-y-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <h1 className="font-display text-3xl sm:text-4xl text-umber">Privacy Policy</h1>
      <div className="space-y-4 max-w-[68ch] text-base text-umber-muted leading-relaxed">
        <p>
          Kritika Arts collects only the contact, shipping address, and customization details needed
          to engrave, pack, and deliver your order, and to respond to your enquiries.
        </p>
        <p>
          In this local storefront edition, your basket, saved wishlist, language preference, and
          most recent demo order summary are stored in your browser&apos;s localStorage. We do not
          sell or share customer phone numbers or addresses with third-party marketers.
        </p>
        <p>
          For data updates or deletion requests, contact kritikaartskorba@gmail.com or call +91
          94252 24572.
        </p>
      </div>
    </div>
  );
}
