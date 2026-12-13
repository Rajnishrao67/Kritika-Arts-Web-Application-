import { CATEGORY_TREE, DEPARTMENTS } from "@/data/categories";
import { HERO_SLIDES } from "@/data/heroSlides";
import { PRODUCTS } from "@/data/products";
import { BLOG_POSTS } from "@/data/blog";
import { ACTIVE_FESTIVALS } from "@/data/festivals";
import { UI_COPY, type Language, type UIStrings } from "@/data/i18n";
import type {
  BlogPostDocument,
  CategoryDocument,
  DepartmentDocument,
  FestivalDocument,
  HeroSlideDocument,
  PortableTextBlock,
  ProductDocument,
} from "@/lib/types";

export type {
  BlogPostDocument,
  CategoryDocument,
  DepartmentDocument,
  FestivalDocument,
  FrameShape,
  HeroSlideDocument,
  HeroSlideTone,
  PortableTextBlock,
  ProductDocument,
  SanityImageObject,
} from "@/lib/types";
export type { Language, UIStrings };

export interface CategoryBreadcrumb {
  slug: string;
  name: string;
  nameHi: string;
  href: string;
}

export interface CategoryMatch {
  node: CategoryDocument;
  path: string[];
  breadcrumbs: CategoryBreadcrumb[];
}

export interface ProductQueryOptions {
  categoryPath?: string[];
  minPrice?: number;
  maxPrice?: number;
  material?: string;
  minRating?: number;
  inStockOnly?: boolean;
  deity?: string;
  festival?: string;
  sort?: "popularity" | "newest" | "price-asc" | "price-desc";
}

export function portableTextToPlain(blocks: PortableTextBlock[]): string[] {
  return blocks.map((b) => b.children.map((c) => c.text).join(""));
}

export function getHeroSlides(): HeroSlideDocument[] {
  return [...HERO_SLIDES].sort((a, b) => a.order - b.order);
}

export function getDepartments(): DepartmentDocument[] {
  return [...DEPARTMENTS].sort((a, b) => a.order - b.order);
}

export function getCategoryTree(): CategoryDocument[] {
  // Exclude alias helper nodes from mega-menu listing; they remain resolvable in getCategoryByPath
  return CATEGORY_TREE.filter((c) => !c._id.endsWith("-alias"));
}

export function getCategoryByPath(slugSegments: string[]): CategoryMatch | null {
  if (!slugSegments || slugSegments.length === 0) return null;

  let currentList = CATEGORY_TREE;
  let currentNode: CategoryDocument | undefined;
  const breadcrumbs: CategoryBreadcrumb[] = [];
  const accumulated: string[] = [];

  for (const segment of slugSegments) {
    currentNode = currentList.find((cat) => cat.slug.current === segment);
    if (!currentNode) return null;
    accumulated.push(currentNode.slug.current);
    breadcrumbs.push({
      slug: currentNode.slug.current,
      name: currentNode.name,
      nameHi: currentNode.nameHi,
      href: `/category/${accumulated.join("/")}`,
    });
    currentList = currentNode.children ?? [];
  }

  if (!currentNode) return null;
  return {
    node: currentNode,
    path: accumulated,
    breadcrumbs,
  };
}

export function getAllCategoryPaths(): string[][] {
  const paths: string[][] = [];
  function walk(nodes: CategoryDocument[], prefix: string[]) {
    for (const node of nodes) {
      const next = [...prefix, node.slug.current];
      paths.push(next);
      if (node.children?.length) {
        walk(node.children, next);
      }
    }
  }
  walk(CATEGORY_TREE, []);
  return paths;
}

export function getProducts(options: ProductQueryOptions = {}): ProductDocument[] {
  let result = [...PRODUCTS];

  if (options.categoryPath && options.categoryPath.length > 0) {
    const prefix = options.categoryPath;
    result = result.filter((p) => {
      if (p.categoryPath.length >= prefix.length) {
        const matchesPath = prefix.every((seg, idx) => p.categoryPath[idx] === seg);
        if (matchesPath) return true;
      }
      if (
        prefix[0] === "festival-collections" &&
        (!prefix[1] || p.festivalTags?.includes(prefix[1])) &&
        Boolean(p.festivalTags?.length)
      ) {
        return true;
      }
      return false;
    });
  }

  if (typeof options.minPrice === "number") {
    result = result.filter((p) => p.price >= options.minPrice!);
  }
  if (typeof options.maxPrice === "number") {
    result = result.filter((p) => p.price <= options.maxPrice!);
  }
  if (options.material && options.material !== "all") {
    const matLower = options.material.toLowerCase();
    result = result.filter((p) => p.material.toLowerCase().includes(matLower));
  }
  if (typeof options.minRating === "number" && options.minRating > 0) {
    result = result.filter((p) => p.rating >= options.minRating!);
  }
  if (options.inStockOnly) {
    result = result.filter((p) => p.stock > 0);
  }
  if (options.deity) {
    const deityLower = options.deity.toLowerCase();
    result = result.filter((p) => p.deityTags?.includes(deityLower));
  }
  if (options.festival) {
    result = result.filter((p) => p.festivalTags?.includes(options.festival!));
  }

  switch (options.sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "newest":
      result.reverse();
      break;
    case "popularity":
    default:
      result.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
  }

  return result;
}

export function getProduct(slug: string): ProductDocument | null {
  return PRODUCTS.find((p) => p.slug.current === slug) ?? null;
}

export function getRelatedProducts(product: ProductDocument): ProductDocument[] {
  return product.relatedProducts
    .map((refObj) => PRODUCTS.find((p) => p._id === refObj._ref))
    .filter((p): p is ProductDocument => Boolean(p));
}

export interface SearchResult {
  products: ProductDocument[];
  categories: { name: string; nameHi: string; href: string }[];
}

export function search(query: string): SearchResult {
  const q = query.trim().toLowerCase();
  if (!q) {
    return { products: PRODUCTS, categories: [] };
  }

  const matchedProducts = PRODUCTS.filter((p) => {
    const haystack = [
      p.title,
      p.shortTitle,
      p.material,
      p.sku,
      p.categoryPath.join(" "),
      ...(p.deityTags ?? []),
      ...p.highlights,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });

  const matchedCategories: { name: string; nameHi: string; href: string }[] = [];
  function walk(nodes: CategoryDocument[], prefix: string[]) {
    for (const node of nodes) {
      if (node._id.endsWith("-alias")) continue;
      const next = [...prefix, node.slug.current];
      if (
        node.name.toLowerCase().includes(q) ||
        node.nameHi.includes(query.trim()) ||
        node.slug.current.includes(q)
      ) {
        matchedCategories.push({
          name: node.name,
          nameHi: node.nameHi,
          href: `/category/${next.join("/")}`,
        });
      }
      if (node.children?.length) {
        walk(node.children, next);
      }
    }
  }
  walk(CATEGORY_TREE, []);

  return {
    products: matchedProducts,
    categories: matchedCategories.slice(0, 8),
  };
}

export function getBlogPosts(): BlogPostDocument[] {
  return BLOG_POSTS;
}

export function getBlogPost(slug: string): BlogPostDocument | null {
  return BLOG_POSTS.find((b) => b.slug.current === slug) ?? null;
}

export function getFestivals(): FestivalDocument[] {
  return ACTIVE_FESTIVALS;
}

export function getUiCopy(lang: Language): UIStrings {
  return UI_COPY[lang];
}

export const DEITY_LINKS = [
  {
    id: "ganesh",
    name: "Ganesh Ji",
    nameHi: "गणेश जी",
    subtitle: "Marble & Brass Vinayak",
    href: "/category/statues/marble-idols/ganesh-ji",
  },
  {
    id: "shiva",
    name: "Lord Shiva",
    nameHi: "भगवान शिव",
    subtitle: "Shivlings, Nandi & Malas",
    href: "/category/shivlings-and-nandi",
  },
  {
    id: "hanuman",
    name: "Hanuman Ji",
    nameHi: "हनुमान जी",
    subtitle: "Marble, Brass & Gada",
    href: "/category/statues/marble-idols/hanuman-ji",
  },
  {
    id: "laxmi",
    name: "Maa Laxmi",
    nameHi: "माँ लक्ष्मी",
    subtitle: "Idols & Shreeyantras",
    href: "/category/statues/marble-idols/maa-laxmi",
  },
  {
    id: "krishna",
    name: "Krishna Ji",
    nameHi: "श्रीकृष्ण",
    subtitle: "Laddu Gopal & Yugal",
    href: "/category/statues/marble-idols/krishna-ji",
  },
  {
    id: "durga",
    name: "Maa Durga",
    nameHi: "माँ दुर्गा",
    subtitle: "Murtis & Akhand Jyot",
    href: "/category/statues/marble-idols/maa-durga",
  },
] as const;
