# Kritika Arts — E-Commerce Storefront ("The Sanctum")

Production-ready Next.js 15 (App Router) storefront for **Kritika Arts** (Korba, Chhattisgarh, India) featuring handcrafted Makrana marble idols, pure brass pooja lamps, Karungali malas, a full 15-department category tree, and a live black-granite Shilalekh name plate customizer.

## 1. Setup & Scripts

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Run development server
npm run dev

# Run production build
npm run build

# Run unit tests (cart totals, coupon logic, PIN validation)
npm test

# Lint check
npm run lint
```

## 2. Folder Map

```text
├── app/                         # Next.js App Router pages, metadata, sitemap.ts, robots.ts
│   ├── category/[...slug]/      # Dynamic routes for all 15 category branches & sub-categories
│   ├── product/[slug]/          # Product detail pages + Granite Shilalekh customizer
│   ├── cart/                    # Full shopping basket page
│   ├── checkout/                # Guest checkout with Indian PIN validation + COD/Razorpay mock
│   ├── order-confirmation/[id]/ # Order summary & confirmation
│   ├── blog/                    # Sanctum Care Journal & articles
│   └── ...                      # wishlist, search, track-order, about, contact, policies, faq
├── components/
│   ├── ui/                      # ArchFrame, Breadcrumb, DiyaIllustration, PortableTextBlocks
│   ├── layout/                  # SiteHeader (mega-menu, instant search, EN/हिन्दी, logo), SiteFooter
│   ├── home/                    # HeroSlider (Embla + Framer Motion 6 slides), CategoryMosaic (15 departments), DeityStrip, FestivalBanner
│   ├── product/                 # ProductCard, CatalogView, ProductGallery, NamePlateCustomizer
│   └── cart/                    # CartDrawer
├── data/                        # Sanity-shaped local data (_id, slug.current, refs, PortableText): categories.ts, heroSlides.ts, products.ts, blog.ts, festivals.ts, i18n.ts
├── lib/                         # catalog.ts (sole data boundary), sanity.example.ts (GROQ queries), types.ts, pricing.ts, validation.ts, payments.ts, format.ts, env.ts
├── store/                       # useAppStore.ts (Zustand persisted to localStorage)
├── public/logo.webp             # Kritika Arts original logo
├── public/departments/<slug>.jpg # 15 department mosaic images
├── public/products/<slug>/      # 1.jpg – 4.jpg per product
└── tests/                       # Vitest unit tests
```

## 3. How to Add a Product

1. Create a folder `public/products/<your-product-slug>/` and place `1.jpg` through `4.jpg` inside it.
2. Open `data/products.ts` and add a new object matching the `Product` interface (ensure `categoryPath` matches the exact kebab-case slugs in `data/categories.ts`).
3. Run `npm run build` to verify static generation and TypeScript types.

## 4. How to Add a Category

1. Open `data/categories.ts` and add a `CategoryNode` (with `slug` in `kebab-case`, `name`, `nameHi`, `description`, `descriptionHi`, `shape`, and optional `children`).
2. `app/category/[...slug]/page.tsx`, `SiteHeader.tsx`, and `app/sitemap.ts` automatically read from `getCategoryTree()` in `lib/catalog.ts`.

## 5. How to Replace Placeholder Images

Replace the files inside `public/products/<slug>/1.jpg` through `4.jpg` with your own photography (recommended `960×960` or `1200×1200` JPEG/WebP). No code changes are required if filenames remain `1.jpg`–`4.jpg`.

## 6. Connecting Sanity CMS (or WooCommerce / Database) Later

All UI components query catalog, hero slide, department, and journal data exclusively through `lib/catalog.ts` (`getProducts`, `getProduct`, `getCategoryTree`, `getDepartments`, `getHeroSlides`, `search`). Every document in `/data` already mirrors Sanity's document shape (`_id`, `slug.current`, `_ref` references, image objects with `src`/`alt`/`width`/`height`, and Portable Text `block` arrays).

To connect a live Sanity dataset:
1. Check the reference GROQ queries in `lib/sanity.example.ts`.
2. Replace the local `/data` reads inside `lib/catalog.ts` with `sanityClient.fetch(...)`—no component changes are needed.
3. Replace `processPayment` in `lib/payments.ts` with a Next.js Route Handler calling the live Razorpay Orders API and verifying payment signatures.
