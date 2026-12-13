"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/lib/validation";
import { siteConfig } from "@/lib/env";
import { buildWhatsappUrl } from "@/lib/format";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  function onSubmit() {
    setSubmitted(true);
    reset();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <h1 className="font-display text-3xl sm:text-4xl text-umber mb-3">Contact Korba Studio</h1>
      <p className="max-w-[62ch] text-base text-umber-muted mb-10">
        Reach out for custom temple murti dimensions, bulk corporate or festival gift orders, or
        granite shilalekh engraving proofs.
      </p>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Form */}
        <div className="lg:col-span-7 border border-stone bg-white/80 p-6 sm:p-8">
          {submitted ? (
            <div className="border border-tulsi bg-tulsi-light p-6 space-y-3">
              <h2 className="font-display text-2xl text-tulsi">Message received</h2>
              <p className="text-sm text-umber">
                Thank you for writing to Kritika Arts. Our Korba team replies within one business day,
                or message us immediately on WhatsApp (+91 94252 24572).
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-medium text-umber underline"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <h2 className="font-display text-2xl text-umber mb-2">Send an enquiry</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-umber mb-1">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    {...register("name")}
                    className="w-full border border-stone bg-marble px-3 py-2 text-sm text-umber"
                  />
                  {errors.name && <p className="mt-1 text-xs text-kumkum">{errors.name.message}</p>}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-medium text-umber mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    {...register("phone")}
                    className="w-full border border-stone bg-marble px-3 py-2 text-sm text-umber"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-kumkum">{errors.phone.message}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contact-email" className="block text-xs font-medium text-umber mb-1">
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    {...register("email")}
                    className="w-full border border-stone bg-marble px-3 py-2 text-sm text-umber"
                  />
                  {errors.email && <p className="mt-1 text-xs text-kumkum">{errors.email.message}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-umber mb-1">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    {...register("subject")}
                    placeholder="e.g. Custom 18-inch marble Ganesh or Granite Shilalekh"
                    className="w-full border border-stone bg-marble px-3 py-2 text-sm text-umber"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-kumkum">{errors.subject.message}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-umber mb-1">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    {...register("message")}
                    className="w-full border border-stone bg-marble px-3 py-2 text-sm text-umber"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-kumkum">{errors.message.message}</p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="rounded-sm bg-brass px-6 py-2.5 text-sm font-medium text-umber hover:bg-brass/90"
              >
                Submit enquiry
              </button>
            </form>
          )}
        </div>

        {/* Contact details & Map Placeholder */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="border border-stone bg-white/80 p-6 space-y-4">
            <h2 className="font-display text-xl text-umber">Showroom &amp; Workshop</h2>
            <ul className="space-y-3 text-sm text-umber">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brass-deep shrink-0 mt-1" aria-hidden="true" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-brass-deep shrink-0" aria-hidden="true" />
                <a href="tel:+919425224572" className="hover:underline">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-brass-deep shrink-0" aria-hidden="true" />
                <a href={`mailto:${siteConfig.email}`} className="hover:underline">
                  {siteConfig.email}
                </a>
              </li>
            </ul>

            <a
              href={buildWhatsappUrl("Namaste Kritika Arts, I would like to speak with your Korba showroom.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-tulsi px-4 py-2.5 text-sm font-medium text-marble hover:bg-tulsi/90"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Message on WhatsApp</span>
            </a>
          </div>

          {/* Map embed placeholder */}
          <div className="border border-stone bg-marble-warm p-6 space-y-2">
            <p className="font-display text-lg text-umber">Korba Location Map</p>
            <p className="text-xs text-umber-muted">
              Plot No. 16, Geeta Velly, Sanjay Nagar, Korba, Chhattisgarh 495677 (22.3595° N, 82.7501° E)
            </p>
            <div className="mt-3 flex h-44 items-center justify-center border border-dashed border-stone-deep bg-marble text-center p-4">
              <div className="space-y-2">
                <p className="text-xs text-umber-muted">
                  Interactive Google Maps embed placeholder (connect iframe before launch)
                </p>
                <a
                  href="https://maps.google.com/?q=Sanjay+Nagar+Korba+Chhattisgarh+495677"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs font-medium text-brass-deep underline"
                >
                  Open Korba pin in Google Maps
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
