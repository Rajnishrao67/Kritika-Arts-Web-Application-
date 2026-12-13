import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/lib/env";
import { buildWhatsappUrl } from "@/lib/format";

export function SiteFooter() {
  return (
    <footer className="bg-tulsi text-marble border-t border-stone">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & address */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3 rounded-sm bg-marble/95 px-3 py-2">
              <Image
                src="/logo.webp"
                alt="Kritika Arts"
                width={64}
                height={42}
                className="h-10 w-auto object-contain"
              />
              <span className="font-display text-lg text-umber">Kritika Arts</span>
            </div>
            <p className="max-w-xs text-sm text-marble/85 leading-relaxed">
              Stone murtis, solid brass pooja articles, sacred malas, and custom-engraved black
              granite shilalekh crafted and dispatched from Korba, Chhattisgarh.
            </p>
            <ul className="space-y-2.5 text-xs text-marble/85">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-brass mt-0.5" aria-hidden="true" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                <a href="tel:+919425224572" className="hover:underline">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                <a href={`mailto:${siteConfig.email}`} className="hover:underline">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Sanctum Departments */}
          <div>
            <h3 className="font-display text-base text-marble mb-4">Departments</h3>
            <ul className="space-y-2 text-sm text-marble/80">
              <li>
                <Link href="/category/statues/marble-idols" className="hover:text-marble hover:underline">
                  Marble Idols
                </Link>
              </li>
              <li>
                <Link href="/category/pooja-utensils/deepak" className="hover:text-marble hover:underline">
                  Brass Akhand Jyot &amp; Diyas
                </Link>
              </li>
              <li>
                <Link href="/category/shilalekh" className="hover:text-marble hover:underline">
                  Granite Name Plates (Shilalekh)
                </Link>
              </li>
              <li>
                <Link href="/category/shivlings-and-nandi" className="hover:text-marble hover:underline">
                  Shivlings &amp; Nandi
                </Link>
              </li>
              <li>
                <Link href="/category/spiritual-jewelries/mala-garlands" className="hover:text-marble hover:underline">
                  Rudraksh &amp; Mala Garlands
                </Link>
              </li>
              <li>
                <Link href="/category/vastu-and-spirituality" className="hover:text-marble hover:underline">
                  Vastu &amp; Shreeyantras
                </Link>
              </li>
            </ul>
          </div>

          {/* Care & Policies */}
          <div>
            <h3 className="font-display text-base text-marble mb-4">Customer Care</h3>
            <ul className="space-y-2 text-sm text-marble/80">
              <li>
                <Link href="/track-order" className="hover:text-marble hover:underline">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/shipping-delivery" className="hover:text-marble hover:underline">
                  Shipping &amp; Delivery
                </Link>
              </li>
              <li>
                <Link href="/refund-returns" className="hover:text-marble hover:underline">
                  Refund &amp; Returns
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-marble hover:underline">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-marble hover:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-marble hover:underline">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Workshop & Direct Help */}
          <div className="space-y-4">
            <h3 className="font-display text-base text-marble">Workshop &amp; Journal</h3>
            <ul className="space-y-2 text-sm text-marble/80">
              <li>
                <Link href="/about" className="hover:text-marble hover:underline">
                  Our Story &amp; Craftsmanship
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-marble hover:underline">
                  Sanctum Care Journal
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-marble hover:underline">
                  Visit or Message Korba Studio
                </Link>
              </li>
            </ul>
            <a
              href={buildWhatsappUrl("Namaste Kritika Arts, I need help choosing an idol or name plate.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-brass px-4 py-2.5 text-sm font-medium text-umber hover:bg-brass/90 transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-marble/20 pt-6 text-xs text-marble/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Kritika Arts, Korba. Handcrafted in India.</p>
          <p>ISO 9001:2015 Certified Workshop · Pan-India Insured Dispatch</p>
        </div>
      </div>
    </footer>
  );
}
