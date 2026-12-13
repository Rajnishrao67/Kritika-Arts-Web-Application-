"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronDown,
  Globe,
  Heart,
  Menu,
  MessageCircle,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { getCategoryTree, getUiCopy, search } from "@/lib/catalog";
import { useAppStore } from "@/store/useAppStore";
import { buildWhatsappUrl, formatInr } from "@/lib/format";
import { useRouter } from "next/navigation";

export function SiteHeader() {
  const router = useRouter();
  const categories = getCategoryTree();
  const language = useAppStore((s) => s.language);
  const toggleLanguage = useAppStore((s) => s.toggleLanguage);
  const cart = useAppStore((s) => s.cart);
  const wishlist = useAppStore((s) => s.wishlist);
  const setCartDrawerOpen = useAppStore((s) => s.setCartDrawerOpen);
  const prefersReducedMotion = useReducedMotion();

  const [mounted, setMounted] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedCatId, setExpandedCatId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const megaRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    }
    if (megaOpen) {
      document.addEventListener("mousedown", handleOutside);
    }
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [megaOpen]);

  const activeLang = mounted ? language : "en";
  const t = getUiCopy(activeLang);
  const cartCount = mounted ? cart.reduce((sum, i) => sum + i.quantity, 0) : 0;
  const wishlistCount = mounted ? wishlist.length : 0;

  const searchResults = query.trim().length > 0 ? search(query) : { products: [], categories: [] };
  const flatSuggestions = [
    ...searchResults.products.map((p) => ({
      type: "product" as const,
      label: p.shortTitle,
      sub: formatInr(p.price),
      href: `/product/${p.slug.current}`,
      image: p.images[0]?.src ?? null,
    })),
    ...searchResults.categories.map((c) => ({
      type: "category" as const,
      label: activeLang === "hi" ? c.nameHi : c.name,
      sub: activeLang === "hi" ? "श्रेणी" : "Category",
      href: c.href,
      image: null,
    })),
  ];

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (activeIndex >= 0 && flatSuggestions[activeIndex]) {
      setSearchOpen(false);
      router.push(flatSuggestions[activeIndex].href);
      return;
    }
    if (query.trim()) {
      setSearchOpen(false);
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-stone bg-marble/95 backdrop-blur-sm">
      {/* Subtle utility strip */}
      <div className="border-b border-stone/70 bg-tulsi text-marble text-[11px] sm:text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6">
          <p className="truncate">
            {activeLang === "hi"
              ? "₹500 से अधिक के ऑर्डर पर निःशुल्क डिलीवरी — कोरबा से प्रेषित"
              : "Free delivery across India from ₹500 — Korba, Chhattisgarh"}
          </p>
          <div className="hidden items-center gap-4 sm:flex shrink-0">
            <Link href="/track-order" className="hover:underline underline-offset-2">
              {t.nav.trackOrder}
            </Link>
            <a
              href={buildWhatsappUrl("Namaste Kritika Arts, I would like to enquire about an item.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline underline-offset-2"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>+91 94252 24572</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-4 px-3 py-2 sm:px-6 sm:py-2.5">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-stone text-umber hover:bg-stone/40 lg:hidden"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0" aria-label="Kritika Arts home">
            <Image
              src="/logo.webp"
              alt="Kritika Arts logo"
              width={64}
              height={42}
              priority
              className="h-9 sm:h-11 w-auto shrink-0 object-contain"
            />
            <div className="flex flex-col leading-tight min-w-0">
              <span
                className={`text-base sm:text-lg text-umber tracking-tight truncate group-hover:text-brass-deep transition-colors ${
                  activeLang === "hi"
                    ? "font-[family-name:var(--font-devanagari)] font-semibold"
                    : "font-display"
                }`}
              >
                {t.brandName}
              </span>
              <span className="text-[10px] sm:text-[11px] text-umber-muted truncate hidden xs:block sm:block">
                Korba, Chhattisgarh
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 text-sm">
          <div ref={megaRef} className="relative">
            <button
              type="button"
              onClick={() => setMegaOpen((o) => !o)}
              aria-expanded={megaOpen}
              aria-controls="sanctum-mega-menu"
              className="inline-flex items-center gap-1.5 py-2 font-medium text-umber hover:text-brass-deep transition-colors"
            >
              <span>{t.nav.categories}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${megaOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  id="sanctum-mega-menu"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="fixed left-1/2 top-[104px] z-50 w-[min(94vw,1120px)] -translate-x-1/2 border border-stone bg-marble shadow-xl p-6 max-h-[76vh] overflow-y-auto"
                >
                  <div className="mb-4 flex items-center justify-between border-b border-stone pb-3">
                    <p className="font-display text-lg text-umber">
                      {activeLang === "hi" ? "सभी पूजन एवं शिल्प श्रेणियाँ" : "All Sacred Departments"}
                    </p>
                    <Link
                      href="/shop"
                      onClick={() => setMegaOpen(false)}
                      className="text-sm font-medium text-brass-deep hover:underline underline-offset-4"
                    >
                      {t.nav.shopAll}
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-5">
                    {categories.map((cat) => (
                      <div key={cat._id} className="space-y-1.5">
                        <Link
                          href={`/category/${cat.slug.current}`}
                          onClick={() => setMegaOpen(false)}
                          className="block font-display text-base text-umber hover:text-brass-deep"
                        >
                          {activeLang === "hi" ? cat.nameHi : cat.name}
                        </Link>
                        {cat.children && cat.children.length > 0 && (
                          <ul className="space-y-1 text-xs text-umber-muted">
                            {cat.children.map((sub) => (
                              <li key={sub._id}>
                                <Link
                                  href={`/category/${cat.slug.current}/${sub.slug.current}`}
                                  onClick={() => setMegaOpen(false)}
                                  className="hover:text-umber hover:underline underline-offset-2"
                                >
                                  {activeLang === "hi" ? sub.nameHi : sub.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/shop" className="py-2 text-umber hover:text-brass-deep transition-colors">
            {t.nav.shopAll}
          </Link>
          <Link
            href="/product/customized-granite-house-name-plate"
            className="py-2 text-umber hover:text-brass-deep transition-colors"
          >
            {t.nav.shilalekh}
          </Link>
          <Link href="/blog" className="py-2 text-umber hover:text-brass-deep transition-colors">
            {t.nav.blog}
          </Link>
          <Link href="/about" className="py-2 text-umber hover:text-brass-deep transition-colors">
            {t.nav.about}
          </Link>
          <Link href="/contact" className="py-2 text-umber hover:text-brass-deep transition-colors">
            {t.nav.contact}
          </Link>
        </nav>

        {/* Action controls: streamlined on <sm so 375px stays airy with 44px touch targets */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setTimeout(() => searchInputRef.current?.focus(), 60);
            }}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-stone bg-marble text-umber hover:border-brass-deep"
            aria-label="Search catalog"
            aria-expanded={searchOpen}
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={toggleLanguage}
            className="hidden sm:inline-flex h-11 items-center justify-center rounded-sm border border-stone px-2.5 text-xs font-medium text-umber hover:border-brass-deep"
            aria-label="Toggle language between English and Hindi"
          >
            {activeLang === "hi" ? "EN" : "हिन्दी"}
          </button>

          <a
            href={buildWhatsappUrl("Namaste Kritika Arts, I would like assistance with an order.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex h-11 items-center gap-1.5 rounded-sm border border-tulsi/40 bg-tulsi-light px-3 text-xs font-medium text-tulsi hover:bg-tulsi hover:text-marble transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{t.nav.whatsapp}</span>
          </a>

          <Link
            href="/wishlist"
            className="relative hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-sm border border-stone text-umber hover:border-brass-deep"
            aria-label={`Wishlist (${wishlistCount} items)`}
          >
            <Heart className="h-4 w-4" aria-hidden="true" />
            {wishlistCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-kumkum px-1 text-[10px] font-semibold text-marble">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setCartDrawerOpen(true)}
            className="relative inline-flex h-11 items-center gap-1.5 rounded-sm bg-umber px-3 sm:px-3.5 text-xs font-medium text-marble hover:bg-umber/90 transition-colors"
            aria-label={`Open cart (${cartCount} items)`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t.nav.cart}</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brass px-1.5 text-[11px] font-semibold text-umber">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Instant Search Bar Dropdown */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="border-t border-stone bg-marble overflow-hidden"
          >
            <div className="mx-auto max-w-3xl px-4 py-4 sm:px-6">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center gap-2">
                <Search className="h-4 w-4 text-umber-muted shrink-0" aria-hidden="true" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(-1);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setActiveIndex((i) => Math.min(i + 1, flatSuggestions.length - 1));
                    } else if (e.key === "ArrowUp") {
                      e.preventDefault();
                      setActiveIndex((i) => Math.max(i - 1, -1));
                    }
                  }}
                  placeholder={t.nav.searchPlaceholder}
                  aria-label={t.nav.searchPlaceholder}
                  className="w-full border border-stone bg-white/80 px-3 py-2.5 text-sm text-umber placeholder:text-umber-muted/70 focus:border-brass-deep focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 bg-brass px-4 py-2.5 text-sm font-medium text-umber hover:bg-brass/90"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-2 text-umber-muted hover:text-umber"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>

              {query.trim().length > 0 && (
                <div className="mt-3 border border-stone bg-white/90 divide-y divide-stone/60 max-h-[55vh] overflow-y-auto">
                  {flatSuggestions.length === 0 ? (
                    <p className="p-3 text-sm text-umber-muted">
                      No direct matches for &ldquo;{query}&rdquo;. Press Enter to search all offerings or{" "}
                      <a
                        href={buildWhatsappUrl(`Namaste, I am looking for: ${query}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brass-deep underline"
                      >
                        ask us on WhatsApp
                      </a>
                      .
                    </p>
                  ) : (
                    flatSuggestions.map((item, idx) => (
                      <Link
                        key={`${item.href}-${idx}`}
                        href={item.href}
                        onClick={() => setSearchOpen(false)}
                        className={`flex items-center justify-between gap-3 px-3 py-2.5 text-sm transition-colors ${
                          idx === activeIndex ? "bg-stone/40" : "hover:bg-stone/25"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {item.image && (
                            <Image
                              src={item.image}
                              alt=""
                              width={36}
                              height={36}
                              className="h-9 w-9 object-cover border border-stone shrink-0"
                            />
                          )}
                          <span className="truncate font-medium text-umber">{item.label}</span>
                        </div>
                        <span className="shrink-0 text-xs text-umber-muted">{item.sub}</span>
                      </Link>
                    ))
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer with accordion categories & motion */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-umber/55 backdrop-blur-[2px] lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { x: "-100%" }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? undefined : { x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-dvh w-[min(88vw,380px)] flex-col bg-marble shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              {/* Drawer top bar */}
              <div className="flex items-center justify-between border-b border-stone px-4 py-3.5 bg-marble-warm shrink-0">
                <div className="flex items-center gap-2.5">
                  <Image src="/logo.webp" alt="Kritika Arts" width={48} height={32} className="h-8 w-auto" />
                  <span className="font-display text-lg text-umber">{t.brandName}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-stone text-umber hover:bg-stone/40"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Quick utility strip inside drawer (Language, Wishlist, WhatsApp) */}
              <div className="grid grid-cols-3 gap-2 border-b border-stone bg-white/60 px-4 py-3 shrink-0">
                <button
                  type="button"
                  onClick={toggleLanguage}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-sm border border-stone bg-marble text-xs font-medium text-umber"
                >
                  <Globe className="h-3.5 w-3.5 text-brass-deep" aria-hidden="true" />
                  <span>{activeLang === "hi" ? "English" : "हिन्दी"}</span>
                </button>
                <Link
                  href="/wishlist"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-sm border border-stone bg-marble text-xs font-medium text-umber"
                >
                  <Heart className="h-3.5 w-3.5 text-kumkum" aria-hidden="true" />
                  <span>Wishlist ({wishlistCount})</span>
                </Link>
                <a
                  href={buildWhatsappUrl("Namaste Kritika Arts, I need help on mobile.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-sm border border-tulsi/40 bg-tulsi-light text-xs font-medium text-tulsi"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* Scrollable nav content */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
                {/* Primary shortcuts */}
                <nav aria-label="Mobile quick links" className="grid grid-cols-2 gap-2 text-sm font-medium">
                  <Link
                    href="/shop"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border border-stone bg-white/75 px-3 py-2.5 text-umber"
                  >
                    <span>{t.nav.shopAll}</span>
                  </Link>
                  <Link
                    href="/product/customized-granite-house-name-plate"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border border-brass/50 bg-marble-warm px-3 py-2.5 text-umber"
                  >
                    <span>{t.nav.shilalekh}</span>
                  </Link>
                  <Link
                    href="/track-order"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border border-stone bg-white/75 px-3 py-2.5 text-umber"
                  >
                    <span>{t.nav.trackOrder}</span>
                  </Link>
                  <Link
                    href="/blog"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border border-stone bg-white/75 px-3 py-2.5 text-umber"
                  >
                    <span>{t.nav.blog}</span>
                  </Link>
                  <Link
                    href="/about"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border border-stone bg-white/75 px-3 py-2.5 text-umber"
                  >
                    <span>{t.nav.about}</span>
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border border-stone bg-white/75 px-3 py-2.5 text-umber"
                  >
                    <span>{t.nav.contact}</span>
                  </Link>
                </nav>

                {/* Accordion categories */}
                <div>
                  <p className="mb-2.5 text-xs font-medium text-umber-muted">
                    {activeLang === "hi" ? "सभी पूजन विभाग" : "Sanctum Departments"}
                  </p>
                  <ul className="divide-y divide-stone border border-stone bg-white/75">
                    {categories.map((cat) => {
                      const hasChildren = Boolean(cat.children?.length);
                      const isExpanded = expandedCatId === cat._id;

                      return (
                        <li key={cat._id}>
                          <div className="flex items-center justify-between">
                            <Link
                              href={`/category/${cat.slug.current}`}
                              onClick={() => setMobileOpen(false)}
                              className="flex-1 px-3.5 py-3 text-sm font-medium text-umber hover:text-brass-deep"
                            >
                              {activeLang === "hi" ? cat.nameHi : cat.name}
                            </Link>
                            {hasChildren && (
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedCatId(isExpanded ? null : cat._id)
                                }
                                aria-expanded={isExpanded}
                                aria-label={`Toggle ${cat.name} sub-categories`}
                                className="flex h-11 w-11 items-center justify-center border-l border-stone/70 text-umber-muted hover:text-umber"
                              >
                                <ChevronDown
                                  className={`h-4 w-4 transition-transform duration-200 ${
                                    isExpanded ? "rotate-180 text-brass-deep" : ""
                                  }`}
                                  aria-hidden="true"
                                />
                              </button>
                            )}
                          </div>

                          <AnimatePresence initial={false}>
                            {hasChildren && isExpanded && (
                              <motion.div
                                initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                                transition={{ duration: 0.2, ease: "easeOut" }}
                                className="overflow-hidden border-t border-stone/70 bg-marble/70"
                              >
                                <ul className="px-4 py-2.5 space-y-1.5 text-xs text-umber-muted">
                                  {cat.children!.map((sub) => (
                                    <li key={sub._id}>
                                      <Link
                                        href={`/category/${cat.slug.current}/${sub.slug.current}`}
                                        onClick={() => setMobileOpen(false)}
                                        className="block py-1 text-umber/90 hover:text-brass-deep"
                                      >
                                        {activeLang === "hi" ? sub.nameHi : sub.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
