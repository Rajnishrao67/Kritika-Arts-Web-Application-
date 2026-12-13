/**
 * Sanity CMS integration stub for Kritika Arts.
 *
 * All data access in components flows exclusively through `/lib/catalog.ts`.
 * When connecting a live Sanity dataset (`next-sanity` + `@sanity/image-url`),
 * replace the local `/data` reads inside `/lib/catalog.ts` with the GROQ queries below.
 */

/*
import { createClient } from "next-sanity";

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-01-01",
  useCdn: true,
});

// 1. Hero Slides (6 ordered slides for the Sanctum banner slider)
export const HERO_SLIDES_GROQ = `*[_type == "heroSlide"] | order(order asc) {
  _id,
  _type,
  order,
  slug,
  tone,
  headline,
  headlineHi,
  copy,
  copyHi,
  ctaLabel,
  ctaLabelHi,
  ctaHref,
  hasDiyaInteraction,
  "image": {
    "_type": "image",
    "src": image.asset->url,
    "alt": image.alt,
    "width": image.asset->metadata.dimensions.width,
    "height": image.asset->metadata.dimensions.height,
    "blurDataURL": image.asset->metadata.lqip
  }
}`;

// 2. Fifteen Departments Mosaic ("Browse the sanctum")
export const DEPARTMENTS_GROQ = `*[_type == "department"] | order(order asc) {
  _id,
  _type,
  order,
  name,
  nameHi,
  slug,
  productCount,
  tileRole,
  frameShape,
  gridSpanClass,
  "image": {
    "_type": "image",
    "src": image.asset->url,
    "alt": image.alt,
    "width": image.asset->metadata.dimensions.width,
    "height": image.asset->metadata.dimensions.height,
    "blurDataURL": image.asset->metadata.lqip
  },
  topSubcategories[]->{
    _id,
    name,
    nameHi,
    slug,
    "href": "/category/" + slug.current
  }
}`;

// 3. Full Product Catalog / Filtered Query
export const PRODUCTS_GROQ = `*[_type == "product"] | order(reviewCount desc) {
  _id,
  _type,
  slug,
  title,
  shortTitle,
  categories,
  categoryPath,
  deityTags,
  festivalTags,
  price,
  mrp,
  discountPercent,
  rating,
  reviewCount,
  stock,
  sku,
  material,
  dimensions,
  weight,
  finish,
  origin,
  frameShape,
  isCustomizableNamePlate,
  variants,
  description,
  highlights,
  specs,
  careInstructions,
  whatsInTheBox,
  shippingNote,
  faqs,
  reviews,
  "images": images[]{
    "_type": "image",
    "src": asset->url,
    "alt": alt,
    "width": asset->metadata.dimensions.width,
    "height": asset->metadata.dimensions.height,
    "blurDataURL": asset->metadata.lqip
  },
  relatedProducts,
  seo
}`;

// 4. Single Product by Slug
export const PRODUCT_BY_SLUG_GROQ = `*[_type == "product" && slug.current == $slug][0] {
  ...,
  "images": images[]{
    "_type": "image",
    "src": asset->url,
    "alt": alt,
    "width": asset->metadata.dimensions.width,
    "height": asset->metadata.dimensions.height,
    "blurDataURL": asset->metadata.lqip
  }
}`;

// 5. Category Tree
export const CATEGORIES_GROQ = `*[_type == "category" && !defined(parent)] | order(name asc) {
  _id,
  _type,
  slug,
  name,
  nameHi,
  description,
  descriptionHi,
  shape,
  featured,
  "children": *[_type == "category" && parent._ref == ^._id] {
    _id, _type, slug, name, nameHi, description, descriptionHi, shape, parent,
    "children": *[_type == "category" && parent._ref == ^._id]
  }
}`;
*/

export const SANITY_EXAMPLE_DOC_NOTE =
  "See comments in lib/sanity.example.ts for planned GROQ queries.";
