"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getDepartments, type DepartmentDocument, type FrameShape } from "@/lib/catalog";
import { useAppStore } from "@/store/useAppStore";

function shapeContainerClass(shape: FrameShape, role: DepartmentDocument["tileRole"]): string {
  if (shape === "circle") {
    return "rounded-full aspect-square max-w-[200px] mx-auto";
  }
  if (shape === "arch") {
    return role === "feature"
      ? "rounded-t-[999px] rounded-b-sm aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[340px]"
      : "rounded-t-[999px] rounded-b-sm aspect-[4/5]";
  }
  if (shape === "tall") {
    return role === "feature"
      ? "rounded-sm aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[340px]"
      : "rounded-sm aspect-[3/4]";
  }
  if (shape === "wide") {
    return "rounded-sm aspect-[16/10]";
  }
  if (shape === "chamfer") {
    return "rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm aspect-[4/3]";
  }
  return "rounded-none aspect-square";
}

export function CategoryMosaic() {
  const departments = getDepartments();
  const language = useAppStore((s) => s.language);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  return (
    <section
      aria-labelledby="browse-sanctum-heading"
      className="marble-surface border-b border-stone py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <h2
            id="browse-sanctum-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] text-umber leading-tight"
          >
            {language === "hi" ? "पूजन व शिल्प श्रेणियाँ" : "Browse the sanctum"}
          </h2>
          <p className="mt-3 max-w-[60ch] text-base text-umber-muted leading-relaxed">
            {language === "hi"
              ? "मूर्तियों, दैनिक पूजा पात्रों, यंत्रों एवं शिलालेख सहित पंद्रह पारंपरिक विभाग।"
              : "Fifteen traditional departments spanning stone murtis, daily pooja brassware, yantras, and carved entrance plaques."}
          </p>
        </div>

        {/* 15-department asymmetric mosaic: 2-col mobile, 3-col tablet, 12-col desktop */}
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-12 lg:auto-rows-[minmax(210px,auto)]">
          {departments.map((dept) => {
            const isOpenOnTouch = expandedSlug === dept.slug.current;
            const deptName = language === "hi" ? dept.nameHi : dept.name;

            return (
              <article
                key={dept._id}
                className={`group relative flex flex-col justify-between border border-brass/45 bg-marble/90 p-3.5 sm:p-4 transition-all duration-300 hover:border-brass focus-within:border-brass hover:shadow-[0_0_24px_-6px_rgba(184,146,63,0.35)] focus-within:shadow-[0_0_24px_-6px_rgba(184,146,63,0.35)] ${dept.gridSpanClass}`}
              >
                {/* Primary link covering image & heading */}
                <Link
                  href={`/category/${dept.slug.current}`}
                  className="block flex-1 focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <div
                    className={`relative w-full overflow-hidden border border-stone/80 bg-[#EAE7DF] ${shapeContainerClass(
                      dept.frameShape,
                      dept.tileRole
                    )}`}
                  >
                    <Image
                      src={dept.image.src}
                      alt={dept.image.alt}
                      fill
                      sizes={
                        dept.tileRole === "feature"
                          ? "(max-width: 768px) 100vw, 42vw"
                          : "(max-width: 768px) 50vw, 25vw"
                      }
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] group-focus-within:scale-[1.04]"
                    />
                  </div>

                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <h3
                      className={`text-umber leading-snug group-hover:text-brass-deep transition-colors ${
                        dept.tileRole === "feature" ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
                      } ${
                        language === "hi"
                          ? "font-[family-name:var(--font-devanagari)] font-semibold"
                          : "font-display"
                      }`}
                    >
                      {deptName}
                    </h3>
                    <span className="shrink-0 text-xs text-umber-muted">
                      {dept.productCount} {language === "hi" ? "वस्तुएँ" : "pieces"}
                    </span>
                  </div>
                </Link>

                {/* Top 3 subcategories: visible on hover/focus on desktop, toggleable on touch */}
                {dept.topSubcategories.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-stone/60">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedSlug((prev) =>
                          prev === dept.slug.current ? null : dept.slug.current
                        )
                      }
                      aria-expanded={isOpenOnTouch}
                      className="text-[11px] font-medium text-brass-deep underline-offset-2 hover:underline md:hidden"
                    >
                      {isOpenOnTouch ? "Hide sub-categories" : "Sub-categories"}
                    </button>

                    <ul
                      className={`${
                        isOpenOnTouch ? "flex" : "hidden"
                      } md:flex md:opacity-0 md:max-h-0 md:overflow-hidden md:group-hover:opacity-100 md:group-hover:max-h-24 md:group-focus-within:opacity-100 md:group-focus-within:max-h-24 transition-all duration-300 flex-wrap gap-x-3 gap-y-1 pt-1 text-xs text-umber-muted`}
                    >
                      {dept.topSubcategories.slice(0, 3).map((sub) => (
                        <li key={sub._id + sub.href}>
                          <Link
                            href={sub.href}
                            className="hover:text-umber hover:underline underline-offset-2"
                          >
                            {language === "hi" ? sub.nameHi : sub.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
