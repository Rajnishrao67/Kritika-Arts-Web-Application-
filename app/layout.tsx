import type { Metadata } from "next";
import { Hind, Marcellus, Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { siteConfig } from "@/lib/env";

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
  display: "swap",
});

const hind = Hind({
  weight: ["400", "500", "600"],
  subsets: ["latin", "devanagari"],
  variable: "--font-hind",
  display: "swap",
});

const notoDevanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Kritika Arts — Sacred Marble Idols, Brass Pooja Lamps & Shilalekh",
    template: "%s | Kritika Arts",
  },
  description:
    "Handcrafted Makrana marble idols, pure brass Akhand Jyot diyas, Shivlings, Karungali malas, and custom 24K gold-engraved granite name plates from Korba, Chhattisgarh.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Kritika Arts",
    title: "Kritika Arts — Handcrafted Marble Idols, Brass Pooja Items & Shilalekh",
    description:
      "Heritage mandir craft from Korba, Chhattisgarh. Free PAN-India delivery on orders from ₹500.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Kritika Arts",
    url: siteConfig.siteUrl,
    email: siteConfig.email,
    telephone: "+91-94252-24572",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot No. 16, Geeta Velly, Sanjay Nagar",
      addressLocality: "Korba",
      addressRegion: "Chhattisgarh",
      postalCode: "495677",
      addressCountry: "IN",
    },
  };

  return (
    <html
      lang="en"
      className={`${marcellus.variable} ${hind.variable} ${notoDevanagari.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-marble text-umber antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <CartDrawer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
