"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion, useReducedMotion } from "framer-motion";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Flame,
  PackageCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";
import {
  getHeroSlides,
  type HeroSlideDocument,
  type HeroSlideTone,
} from "@/lib/catalog";
import { useAppStore } from "@/store/useAppStore";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { DiyaIllustration } from "@/components/ui/DiyaIllustration";

const AUTOPLAY_DELAY_MS = 6000;

const TONE_THEME: Record<
  HeroSlideTone,
  {
    bgClass: string;
    textClass: string;
    mutedClass: string;
    ctaClass: string;
    archBorderClass: string;
    navBtnClass: string;
    progressTrackClass: string;
  }
> = {
  marble: {
    bgClass: "marble-surface",
    textClass: "text-umber",
    mutedClass: "text-umber-muted",
    ctaClass: "bg-brass text-umber hover:bg-brass/90",
    archBorderClass: "border-stone bg-marble/90",
    navBtnClass: "border-stone bg-marble/90 text-umber hover:border-brass-deep",
    progressTrackClass: "bg-stone",
  },
  umber: {
    bgClass: "bg-[#2A1810]",
    textClass: "text-[#F1F0EC]",
    mutedClass: "text-[#D9D6CE]",
    ctaClass: "bg-brass text-umber hover:bg-brass/90",
    archBorderClass: "border-brass/55 bg-[#20120C]",
    navBtnClass: "border-brass/40 bg-[#2A1810]/90 text-marble hover:border-brass",
    progressTrackClass: "bg-marble/20",
  },
  brass: {
    bgClass: "bg-[#EAE0CB]",
    textClass: "text-umber",
    mutedClass: "text-[#4D3B2F]",
    ctaClass: "bg-umber text-marble hover:bg-umber/90",
    archBorderClass: "border-brass-deep/45 bg-[#F5EFE2]",
    navBtnClass: "border-brass-deep/40 bg-[#F5EFE2]/90 text-umber hover:border-umber",
    progressTrackClass: "bg-umber/15",
  },
  tulsi: {
    bgClass: "bg-[#2F4A3A]",
    textClass: "text-[#F1F0EC]",
    mutedClass: "text-[#DCE4DF]",
    ctaClass: "bg-brass text-umber hover:bg-brass/90",
    archBorderClass: "border-brass/55 bg-[#243A2D]",
    navBtnClass: "border-marble/30 bg-[#2F4A3A]/90 text-marble hover:border-brass",
    progressTrackClass: "bg-marble/20",
  },
  granite: {
    bgClass: "bg-[#191816]",
    textClass: "text-[#F1F0EC]",
    mutedClass: "text-[#D2CEC5]",
    ctaClass: "bg-brass text-umber hover:bg-brass/90",
    archBorderClass: "border-brass/65 bg-[#121110]",
    navBtnClass: "border-brass/40 bg-[#191816]/90 text-marble hover:border-brass",
    progressTrackClass: "bg-marble/20",
  },
  kumkum: {
    bgClass: "bg-[#3B1918]",
    textClass: "text-[#F1F0EC]",
    mutedClass: "text-[#EADBD9]",
    ctaClass: "bg-brass text-umber hover:bg-brass/90",
    archBorderClass: "border-brass/60 bg-[#2C1211]",
    navBtnClass: "border-brass/40 bg-[#3B1918]/90 text-marble hover:border-brass",
    progressTrackClass: "bg-marble/20",
  },
};

export function HeroSlider() {
  const slides = getHeroSlides();
  const language = useAppStore((s) => s.language);
  const diyaLit = useAppStore((s) => s.diyaLit);
  const toggleDiya = useAppStore((s) => s.toggleDiya);
  const prefersReducedMotion = useReducedMotion();

  const [mounted, setMounted] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const autoplayPlugin = useRef(
    Autoplay({
      delay: AUTOPLAY_DELAY_MS,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      stopOnFocusIn: true,
    })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      duration: prefersReducedMotion ? 0 : 28,
      skipSnaps: false,
    },
    prefersReducedMotion ? [] : [autoplayPlugin.current]
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  // Pause autoplay when tab is hidden
  useEffect(() => {
    if (!emblaApi || prefersReducedMotion) return;
    const plugin = autoplayPlugin.current;
    function handleVisibility() {
      if (document.hidden) {
        plugin.stop();
        setIsPaused(true);
      } else {
        plugin.play();
        setIsPaused(false);
      }
    }
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [emblaApi, prefersReducedMotion]);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const activeSlide: HeroSlideDocument = slides[selectedIndex] ?? slides[0];
  const activeLang = mounted ? language : "en";
  const isWarmDiyaActive = activeSlide.hasDiyaInteraction && diyaLit;
  const activeTheme = TONE_THEME[activeSlide.tone];

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollNext();
    }
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Kritika Arts Sanctum Highlights"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative w-full overflow-hidden border-b border-stone"
    >
      {/* Screen reader live announcement for current slide */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Slide {selectedIndex + 1} of {slides.length}:{" "}
        {activeLang === "hi" ? activeSlide.headlineHi : activeSlide.headline}
      </div>

      {/* Embla Viewport */}
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {slides.map((slide, idx) => {
            const isActive = idx === selectedIndex;
            const theme = TONE_THEME[slide.tone];
            const slideWarmed = Boolean(slide.hasDiyaInteraction && diyaLit);
            const headline = activeLang === "hi" ? slide.headlineHi : slide.headline;
            const copy = activeLang === "hi" ? slide.copyHi : slide.copy;
            const ctaLabel = activeLang === "hi" ? slide.ctaLabelHi : slide.ctaLabel;

            return (
              <div
                key={slide._id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${slides.length}`}
                className={`relative min-w-0 flex-[0_0_100%] min-h-[560px] h-[78svh] md:h-[88vh] flex items-center transition-colors duration-700 ${
                  slideWarmed ? "bg-[#F5EBDC]" : theme.bgClass
                }`}
              >
                {/* Warm lamp halo on Slide 1 when diya is lit */}
                {slide.hasDiyaInteraction && (
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                      slideWarmed ? "opacity-100" : "opacity-0"
                    }`}
                    style={{
                      background:
                        "radial-gradient(circle at 72% 48%, rgba(224, 159, 62, 0.22) 0%, rgba(184, 146, 63, 0.08) 40%, rgba(241, 240, 236, 0) 70%)",
                    }}
                  />
                )}

                <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-12">
                  {/* Left: Editorial headline + thin brass progress line + CTA */}
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: isActive || prefersReducedMotion ? 1 : 0.25,
                      x: prefersReducedMotion ? 0 : isActive ? 0 : 24,
                    }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="lg:col-span-6 space-y-5 z-10"
                  >
                    <h1
                      className={`text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.1] max-w-[16ch] ${
                        theme.textClass
                      } ${
                        activeLang === "hi"
                          ? "font-[family-name:var(--font-devanagari)] font-semibold"
                          : "font-display"
                      }`}
                    >
                      {headline}
                    </h1>

                    {/* Thin brass progress line under the headline */}
                    <div
                      className={`relative h-[2px] w-48 overflow-hidden ${theme.progressTrackClass}`}
                      aria-hidden="true"
                    >
                      {isActive ? (
                        <motion.div
                          key={`progress-${slide._id}-${selectedIndex}-${isPaused ? "p" : "r"}`}
                          initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: prefersReducedMotion || isPaused ? 0 : AUTOPLAY_DELAY_MS / 1000,
                            ease: "linear",
                          }}
                          style={{ transformOrigin: "left" }}
                          className="h-full w-full bg-brass"
                        />
                      ) : (
                        <div className="h-full w-0 bg-brass" />
                      )}
                    </div>

                    <p className={`max-w-[52ch] text-base sm:text-lg leading-relaxed ${theme.mutedClass}`}>
                      {copy}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <Link
                        href={slide.ctaHref}
                        className={`inline-flex items-center justify-center rounded-sm px-6 py-3 text-sm font-medium transition-colors ${theme.ctaClass}`}
                      >
                        {ctaLabel}
                      </Link>

                      {slide.hasDiyaInteraction && (
                        <button
                          type="button"
                          onClick={toggleDiya}
                          aria-pressed={diyaLit}
                          className={`inline-flex items-center gap-2 rounded-sm border px-4 py-3 text-xs font-medium transition-colors ${
                            diyaLit
                              ? "border-brass-deep bg-umber text-marble"
                              : "border-brass bg-marble/85 text-umber hover:bg-brass/20"
                          }`}
                        >
                          <Flame
                            className={`h-3.5 w-3.5 ${diyaLit ? "text-brass" : "text-brass-deep"}`}
                            aria-hidden="true"
                          />
                          <span>
                            {diyaLit
                              ? activeLang === "hi"
                                ? "दीपक शांत करें"
                                : "Rest the lamp"
                              : activeLang === "hi"
                              ? "दीपक प्रज्वलित करें"
                              : "Light the diya"}
                          </span>
                        </button>
                      )}
                    </div>
                  </motion.div>

                  {/* Right: Torana stone arch framing the slide image with soft brass rim light */}
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: isActive || prefersReducedMotion ? 1 : 0.25,
                      x: prefersReducedMotion ? 0 : isActive ? 0 : -24,
                    }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="lg:col-span-6 flex items-end justify-center lg:justify-end gap-4"
                  >
                    {slide.hasDiyaInteraction && (
                      <div className="hidden sm:block w-20 h-20 pb-4 shrink-0">
                        <DiyaIllustration lit={diyaLit} className="w-full h-full" />
                      </div>
                    )}

                    <div
                      className={`relative w-full max-w-[260px] sm:max-w-[330px] lg:max-w-[390px] p-2.5 sm:p-3 border rounded-t-[999px] rounded-b-sm transition-shadow duration-700 ${
                        theme.archBorderClass
                      }`}
                      style={{
                        boxShadow: slideWarmed
                          ? "0 0 0 1px rgba(184, 146, 63, 0.55), 0 28px 65px -20px rgba(224, 159, 62, 0.45)"
                          : "0 0 0 1px rgba(184, 146, 63, 0.32), 0 24px 55px -24px rgba(184, 146, 63, 0.32)",
                      }}
                    >
                      <ArchFrame shape="arch" className="aspect-[4/5]">
                        <Image
                          src={slide.image.src}
                          alt={slide.image.alt}
                          fill
                          priority={idx === 0}
                          loading={idx === 0 ? "eager" : "lazy"}
                          sizes="(max-width: 768px) 260px, (max-width: 1024px) 330px, 390px"
                          className="object-cover"
                        />
                      </ArchFrame>
                    </div>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Visible 44px prev / next controls */}
      <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 mx-auto flex max-w-7xl items-center justify-end gap-2.5 px-4 sm:px-6">
        <button
          type="button"
          onClick={scrollPrev}
          aria-label="Previous hero slide"
          className={`pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-sm border transition-colors ${
            isWarmDiyaActive ? TONE_THEME.marble.navBtnClass : activeTheme.navBtnClass
          }`}
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={scrollNext}
          aria-label="Next hero slide"
          className={`pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-sm border transition-colors ${
            isWarmDiyaActive ? TONE_THEME.marble.navBtnClass : activeTheme.navBtnClass
          }`}
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Slim trust bar directly below the hero slider */}
      <div className="border-t border-stone bg-marble px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-umber">
          <span className="inline-flex items-center gap-2">
            <Award className="h-4 w-4 text-tulsi" aria-hidden="true" />
            <span>ISO 9001:2015 certified</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <Truck className="h-4 w-4 text-tulsi" aria-hidden="true" />
            <span>Free delivery from ₹500</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <PackageCheck className="h-4 w-4 text-tulsi" aria-hidden="true" />
            <span>PAN India shipping</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-tulsi" aria-hidden="true" />
            <span>Secure packaging</span>
          </span>
        </div>
      </div>
    </section>
  );
}
