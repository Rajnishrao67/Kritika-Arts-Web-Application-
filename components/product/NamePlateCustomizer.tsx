"use client";

import { MessageCircle } from "lucide-react";
import type { NamePlateCustomization } from "@/lib/pricing";
import { buildWhatsappUrl } from "@/lib/format";

interface NamePlateCustomizerProps {
  value: NamePlateCustomization;
  onChange: (next: NamePlateCustomization) => void;
  onSizeChange: (plateSize: NamePlateCustomization["plateSize"]) => void;
}

const FONT_OPTIONS: {
  id: NamePlateCustomization["fontChoice"];
  label: string;
  className: string;
}[] = [
  {
    id: "marcellus",
    label: "Engraved Serif (Marcellus)",
    className: "font-display tracking-wide",
  },
  {
    id: "devanagari-serif",
    label: "Devanagari / Bilingual",
    className: "font-[family-name:var(--font-devanagari)] font-semibold",
  },
  {
    id: "classic-roman",
    label: "Classic Inscription",
    className: "font-serif tracking-widest uppercase",
  },
];

const PLATE_SIZES: NamePlateCustomization["plateSize"][] = [
  "12×15 inch",
  "14×18 inch",
  "18×24 inch",
];

export function NamePlateCustomizer({
  value,
  onChange,
  onSizeChange,
}: NamePlateCustomizerProps) {
  const activeFont =
    FONT_OPTIONS.find((f) => f.id === value.fontChoice)?.className ?? "font-display";

  const previewWhatsappMsg = [
    "Namaste Kritika Arts, I designed a custom Granite Shilalekh Name Plate:",
    `• Main Text: ${value.nameText || "(not entered)"}`,
    value.line2Text ? `• Line 2: ${value.line2Text}` : null,
    `• Plate Size: ${value.plateSize}`,
    `• Font Style: ${value.fontChoice}`,
    `• Alignment: ${value.alignment}`,
    "Please share carving proof and dispatch timeline.",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section
      aria-label="Live granite name plate customizer"
      className="border border-stone bg-white/80 p-5 sm:p-6 space-y-5"
    >
      <div>
        <h2 className="font-display text-xl text-umber">
          Customize your Granite Shilalekh
        </h2>
        <p className="mt-1 text-xs text-umber-muted">
          Type in English or हिन्दी (Devanagari). Preview updates live in 24K gold finish on black granite.
        </p>
      </div>

      {/* Live Black Granite Preview */}
      <div className="granite-surface relative border-2 border-[#3C352C] p-6 sm:p-8 shadow-inner min-h-[190px] flex flex-col justify-center">
        {/* Corner brass stud details */}
        <span className="absolute left-3 top-3 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#F2D57E] to-[#9B7928]" aria-hidden="true" />
        <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#F2D57E] to-[#9B7928]" aria-hidden="true" />
        <span className="absolute left-3 bottom-3 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#F2D57E] to-[#9B7928]" aria-hidden="true" />
        <span className="absolute right-3 bottom-3 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#F2D57E] to-[#9B7928]" aria-hidden="true" />

        {/* Engraved inner border frame */}
        <div
          className={`border border-[#D4AF37]/45 px-4 py-6 ${
            value.alignment === "center" ? "text-center" : "text-left"
          }`}
        >
          <p
            className={`text-xl sm:text-2xl text-[#E8C868] drop-shadow-[0_1px_1px_rgba(0,0,0,0.9)] break-words ${activeFont}`}
          >
            {value.nameText.trim() || "Sharma Nivas / शर्मा निवास"}
          </p>
          {value.line2Text && (
            <p className="mt-2 text-xs sm:text-sm text-[#D9BA63]/95 tracking-wide break-words">
              {value.line2Text}
            </p>
          )}
        </div>
        <span className="mt-2.5 text-[11px] text-[#C8BFA8]/80 text-right block">
          {value.plateSize} · Deep V-carved 24K gold tone
        </span>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="shilalekh-name" className="block text-xs font-medium text-umber mb-1">
            Name / Family title (English or Devanagari)
          </label>
          <input
            id="shilalekh-name"
            type="text"
            maxLength={48}
            value={value.nameText}
            onChange={(e) => onChange({ ...value, nameText: e.target.value })}
            placeholder="e.g. Sharma Nivas or शर्मा निवास"
            className="w-full border border-stone bg-marble px-3 py-2 text-sm text-umber"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="shilalekh-line2" className="block text-xs font-medium text-umber mb-1">
            Optional line 2 (House no., street, or Shloka)
          </label>
          <input
            id="shilalekh-line2"
            type="text"
            maxLength={60}
            value={value.line2Text ?? ""}
            onChange={(e) => onChange({ ...value, line2Text: e.target.value })}
            placeholder="e.g. Plot 16, Sanjay Nagar"
            className="w-full border border-stone bg-marble px-3 py-2 text-sm text-umber"
          />
        </div>

        <div>
          <label htmlFor="shilalekh-font" className="block text-xs font-medium text-umber mb-1">
            Engraving font style
          </label>
          <select
            id="shilalekh-font"
            value={value.fontChoice}
            onChange={(e) =>
              onChange({
                ...value,
                fontChoice: e.target.value as NamePlateCustomization["fontChoice"],
              })
            }
            className="w-full border border-stone bg-marble px-3 py-2 text-sm text-umber"
          >
            {FONT_OPTIONS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="shilalekh-size" className="block text-xs font-medium text-umber mb-1">
            Granite slab size
          </label>
          <select
            id="shilalekh-size"
            value={value.plateSize}
            onChange={(e) => {
              const size = e.target.value as NamePlateCustomization["plateSize"];
              onChange({ ...value, plateSize: size });
              onSizeChange(size);
            }}
            className="w-full border border-stone bg-marble px-3 py-2 text-sm text-umber"
          >
            {PLATE_SIZES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-medium text-umber">Alignment:</span>
            <button
              type="button"
              onClick={() => onChange({ ...value, alignment: "center" })}
              aria-pressed={value.alignment === "center"}
              className={`border px-3 py-1.5 ${
                value.alignment === "center"
                  ? "border-umber bg-umber text-marble"
                  : "border-stone bg-marble text-umber"
              }`}
            >
              Centered
            </button>
            <button
              type="button"
              onClick={() => onChange({ ...value, alignment: "left" })}
              aria-pressed={value.alignment === "left"}
              className={`border px-3 py-1.5 ${
                value.alignment === "left"
                  ? "border-umber bg-umber text-marble"
                  : "border-stone bg-marble text-umber"
              }`}
            >
              Left-aligned
            </button>
          </div>

          <a
            href={buildWhatsappUrl(previewWhatsappMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-sm border border-tulsi bg-tulsi-light px-3.5 py-2 text-xs font-medium text-tulsi hover:bg-tulsi hover:text-marble transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Send design on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
