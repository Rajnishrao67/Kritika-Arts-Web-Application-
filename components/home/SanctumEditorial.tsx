"use client";

import { useState } from "react";
import Link from "next/link";
import { Award, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import { getUiCopy } from "@/lib/catalog";
import { useAppStore } from "@/store/useAppStore";

const TRUST_ITEMS = [
  {
    icon: Award,
    title: "ISO 9001:2015 Certified",
    detail: "Documented inspection for stone finish, brass weight, and engraving accuracy.",
  },
  {
    icon: Truck,
    title: "Free delivery from ₹500",
    detail: "Complimentary surface dispatch across India on orders of ₹500 and above.",
  },
  {
    icon: PackageCheck,
    title: "PAN-India Insured Shipping",
    detail: "Multi-layered foam crating built specifically for marble idols and glass covers.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Packaging & Care",
    detail: "Every idol and granite shilalekh ships with placement and maintenance notes.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Our 6-inch Makrana Ganesh murti arrived in Nagpur wrapped in custom-fitted foam. The stone grain and serene face look even finer in natural morning light.",
    author: "Vikramaditya Joshi",
    city: "Nagpur, Maharashtra",
  },
  {
    quote:
      "The Akhand Jyot Diya stayed lit through all nine days of Navratri. Being able to raise the cotton wick with the side brass screw saved us so much trouble.",
    author: "Sunita Deshmukh",
    city: "Raipur, Chhattisgarh",
  },
  {
    quote:
      "Kritika Arts carved our family name plate in Devanagari on black granite. The deep gold engraving stands out cleanly at our main gate.",
    author: "Dr. Arvind Verma",
    city: "Bhilai, Chhattisgarh",
  },
];

export function SanctumEditorial() {
  const language = useAppStore((s) => s.language);
  const t = getUiCopy(language).home;
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <>
      {/* Trust section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-2xl sm:text-3xl text-umber mb-8">{t.trustHeading}</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="border border-stone bg-white/60 p-5">
                <Icon className="h-5 w-5 text-tulsi mb-3" aria-hidden="true" />
                <h3 className="font-display text-lg text-umber">{item.title}</h3>
                <p className="mt-1.5 text-sm text-umber-muted leading-relaxed">{item.detail}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Craftsmanship story from Korba */}
      <section className="border-y border-stone bg-white/55">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-3xl text-umber">{t.storyHeading}</h2>
            <p className="max-w-[66ch] text-base text-umber-muted leading-relaxed">
              From our workshop and showroom at Sanjay Nagar in Korba, Kritika Arts brings together
              traditional stone carving, solid brass pooja ware, and deep-engraved granite
              shilalekh under one roof. Whether preparing a compact apartment mandir or commissioning
              an entrance stone plaque, we inspect each item by hand before dispatch.
            </p>
            <p className="max-w-[66ch] text-base text-umber-muted leading-relaxed">
              Unlike mass-market resin casts or vinyl-printed plaques, our Makrana marble statues,
              heavy brass lamps, and natural Karungali malas are sourced for lasting household use.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="text-sm font-medium text-brass-deep underline underline-offset-4 hover:text-umber"
              >
                Read our workshop story
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 border border-stone bg-marble p-6 space-y-4">
            <h3 className="font-display text-xl text-umber">Korba Studio &amp; Showroom</h3>
            <p className="text-sm text-umber-muted leading-relaxed">
              Plot No. 16, Geeta Velly, Sanjay Nagar, Korba, Chhattisgarh 495677, India
            </p>
            <dl className="space-y-2 text-sm border-t border-stone pt-4">
              <div className="flex justify-between gap-2">
                <dt className="text-umber-muted">Phone &amp; WhatsApp</dt>
                <dd className="font-medium text-umber">+91 94252 24572</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-umber-muted">Email</dt>
                <dd className="font-medium text-umber">kritikaartskorba@gmail.com</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-umber-muted">Quality Standard</dt>
                <dd className="font-medium text-tulsi">ISO 9001:2015</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl text-umber mb-8">{t.testimonialsHeading}</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.author}
              className="flex flex-col justify-between border border-stone bg-white/70 p-6"
            >
              <p className="text-sm text-umber leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
              <footer className="mt-4 border-t border-stone/70 pt-3 text-xs">
                <span className="font-semibold text-umber block">{item.author}</span>
                <span className="text-umber-muted">{item.city}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="border-t border-stone bg-marble-warm">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl text-umber">{t.newsletterHeading}</h2>
            <p className="mt-1.5 text-sm text-umber-muted max-w-[60ch]">{t.newsletterSubheading}</p>
          </div>
          {subscribed ? (
            <p className="border border-tulsi bg-tulsi-light px-4 py-3 text-sm text-tulsi">
              Thank you. We will write before upcoming festival seasons.
            </p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex w-full max-w-md flex-col sm:flex-row gap-2.5">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 border border-stone bg-white px-3.5 py-2.5 text-sm text-umber"
              />
              <button
                type="submit"
                className="rounded-sm bg-umber px-5 py-2.5 text-sm font-medium text-marble hover:bg-umber/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
