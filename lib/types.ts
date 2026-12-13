export type FrameShape = "arch" | "square" | "tall" | "chamfer" | "circle" | "wide";

export interface SanitySlug {
  _type: "slug";
  current: string;
}

export interface SanityReference {
  _type: "reference";
  _ref: string;
}

export interface SanityImageObject {
  _type: "image";
  src: string;
  alt: string;
  width: number;
  height: number;
  blurDataURL?: string;
}

export interface PortableTextSpan {
  _key: string;
  _type: "span";
  text: string;
  marks?: ("strong" | "em")[];
}

export interface PortableTextBlock {
  _key: string;
  _type: "block";
  style: "normal" | "h2" | "h3";
  children: PortableTextSpan[];
}

export interface CategoryDocument {
  _id: string;
  _type: "category";
  slug: SanitySlug;
  name: string;
  nameHi: string;
  description: string;
  descriptionHi: string;
  shape: FrameShape;
  parent?: SanityReference;
  featured?: boolean;
  children?: CategoryDocument[];
}

export interface DepartmentSubcategoryLink {
  _id: string;
  name: string;
  nameHi: string;
  slug: SanitySlug;
  href: string;
}

export interface DepartmentDocument {
  _id: string;
  _type: "department";
  order: number;
  name: string;
  nameHi: string;
  slug: SanitySlug;
  productCount: number;
  tileRole: "feature" | "medium" | "small";
  frameShape: FrameShape;
  gridSpanClass: string;
  image: SanityImageObject;
  topSubcategories: DepartmentSubcategoryLink[];
}

export type HeroSlideTone = "marble" | "umber" | "brass" | "tulsi" | "granite" | "kumkum";

export interface HeroSlideDocument {
  _id: string;
  _type: "heroSlide";
  order: number;
  slug: SanitySlug;
  tone: HeroSlideTone;
  headline: string;
  headlineHi: string;
  copy: string;
  copyHi: string;
  ctaLabel: string;
  ctaLabelHi: string;
  ctaHref: string;
  image: SanityImageObject;
  hasDiyaInteraction?: boolean;
}

export interface ProductVariant {
  _key: string;
  id: string;
  label: string;
  price: number;
  mrp: number;
  stock: number;
  dimensions: string;
  weight: string;
}

export interface ProductSpec {
  _key: string;
  label: string;
  value: string;
}

export interface ProductFAQ {
  _key: string;
  question: string;
  answer: string;
}

export interface ProductReview {
  _key: string;
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface ProductDocument {
  _id: string;
  _type: "product";
  slug: SanitySlug;
  title: string;
  shortTitle: string;
  categories: SanityReference[];
  categoryPath: string[];
  deityTags?: string[];
  festivalTags?: string[];
  price: number;
  mrp: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  stock: number;
  sku: string;
  material: string;
  dimensions: string;
  weight: string;
  finish: string;
  origin: string;
  frameShape: FrameShape;
  isCustomizableNamePlate?: boolean;
  variants: ProductVariant[];
  description: PortableTextBlock[];
  highlights: string[];
  specs: ProductSpec[];
  careInstructions: string[];
  whatsInTheBox: string[];
  shippingNote: string;
  faqs: ProductFAQ[];
  reviews: ProductReview[];
  images: SanityImageObject[];
  relatedProducts: SanityReference[];
  seo: {
    title: string;
    description: string;
  };
}

export interface BlogPostDocument {
  _id: string;
  _type: "blogPost";
  slug: SanitySlug;
  title: string;
  titleHi: string;
  excerpt: string;
  publishedAt: string;
  readMinutes: number;
  category: string;
  coverImage: SanityImageObject;
  body: PortableTextBlock[];
}

export interface FestivalDocument {
  _id: string;
  _type: "festival";
  slug: SanitySlug;
  category: SanityReference;
  categoryPath: string[];
  title: string;
  titleHi: string;
  seasonNote: string;
  seasonNoteHi: string;
  description: string;
  descriptionHi: string;
  ctaLabel: string;
  ctaLabelHi: string;
  featuredProduct: SanityReference;
  featuredProductSlug: string;
}
