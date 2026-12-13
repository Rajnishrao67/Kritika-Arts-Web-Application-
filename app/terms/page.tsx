import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms of sale and natural stone variation notes for Kritika Arts.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 space-y-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]} />
      <h1 className="font-display text-3xl sm:text-4xl text-umber">Terms &amp; Conditions</h1>
      <div className="space-y-4 max-w-[68ch] text-base text-umber-muted leading-relaxed">
        <p>
          All products offered by Kritika Arts (Plot No. 16, Geeta Velly, Sanjay Nagar, Korba, C.G.
          495677) are handcrafted using natural stone, pure brass, and natural wood beads. Subtle
          mineral veining in Makrana marble or grain differences in Karungali wood are inherent
          markers of genuine natural materials.
        </p>
        <p>
          Prices are displayed in Indian Rupees (INR). Custom Shilalekh engraving orders proceed to
          carving after verification of spelling and layout.
        </p>
      </div>
    </div>
  );
}
