import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Refund & Returns",
  description: "Transit damage replacement and return guidelines for Kritika Arts orders.",
  alternates: { canonical: "/refund-returns" },
};

export default function RefundReturnsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 space-y-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Refund & Returns" }]} />
      <h1 className="font-display text-3xl sm:text-4xl text-umber">Refund &amp; Returns</h1>
      <div className="space-y-4 max-w-[68ch] text-base text-umber-muted leading-relaxed">
        <p>
          If an idol, borosilicate glass diya dome, or brass article arrives damaged in transit,
          share an unboxing photo or short video within 48 hours of delivery on WhatsApp (+91 94252
          24572) or at kritikaartskorba@gmail.com. We arrange a prompt replacement or full refund.
        </p>
        <h2 className="font-display text-2xl text-umber pt-2">Unused standard items</h2>
        <p>
          Standard, non-customized items may be returned unused in their original protective foam
          packaging within 7 days of delivery.
        </p>
        <h2 className="font-display text-2xl text-umber pt-2">Customized Shilalekh plaques</h2>
        <p>
          Because granite house name plates and commissioned busts are carved specifically to your
          approved text and dimensions, they cannot be returned for change of mind once carving
          begins, though any transit damage or carving error on our part is replaced free of cost.
        </p>
      </div>
    </div>
  );
}
