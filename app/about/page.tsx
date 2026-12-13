import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Our Story & Craftsmanship",
  description:
    "About Kritika Arts in Korba, Chhattisgarh — ISO 9001:2015 certified craftsmanship in Makrana marble idols, brass pooja items, and granite shilalekh.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 space-y-10">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Our Craft" }]} />

      <header className="space-y-3 border-b border-stone pb-6">
        <h1 className="font-display text-3xl sm:text-4xl text-umber">
          Crafted with patience in Korba, Chhattisgarh
        </h1>
        <p className="max-w-[65ch] text-base text-umber-muted">
          Kritika Arts serves households, home mandirs, and community temples across India with
          genuine stone murtis, pure brass lamps, natural prayer malas, and custom granite name
          plates.
        </p>
      </header>

      <section className="space-y-4 max-w-[68ch] text-base text-umber-muted leading-relaxed">
        <h2 className="font-display text-2xl text-umber">Material honesty first</h2>
        <p>
          Much of the online devotional market replaces natural stone with hollow marble-dust resin
          and swaps deep-engraved granite for painted acrylic. At Kritika Arts, every Makrana marble
          statue is carved from solid natural stone, our Akhand Jyot diyas are formed in thick
          pure brass, and our Shilalekh entrance plates are V-carved directly into dense Indian
          black granite.
        </p>
        <h2 className="font-display text-2xl text-umber pt-3">ISO 9001:2015 quality process</h2>
        <p>
          Our studio at Plot No. 16, Geeta Velly, Sanjay Nagar, Korba follows structured quality
          inspection before dispatch: checking marble balance, testing brass screw mechanisms,
          verifying Devanagari and English engraving proofs with the family, and crating delicate
          items in multi-layered high-density foam.
        </p>
      </section>

      <div className="border border-stone bg-white/75 p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl text-umber">Have a custom murti or shilalekh request?</h2>
          <p className="text-sm text-umber-muted">
            Visit our Korba studio or write directly with dimensions.
          </p>
        </div>
        <Link
          href="/contact"
          className="rounded-sm bg-brass px-5 py-2.5 text-sm font-medium text-umber"
        >
          Contact Kritika Arts
        </Link>
      </div>
    </div>
  );
}
