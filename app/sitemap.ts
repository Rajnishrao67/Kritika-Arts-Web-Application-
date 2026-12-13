import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/env";
import { getAllCategoryPaths, getBlogPosts, getProducts } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl;
  const staticRoutes = [
    "",
    "/shop",
    "/about",
    "/contact",
    "/blog",
    "/faq",
    "/shipping-delivery",
    "/refund-returns",
    "/privacy-policy",
    "/terms",
    "/track-order",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${base}${route}`,
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.7,
  }));

  for (const product of getProducts()) {
    entries.push({
      url: `${base}/product/${product.slug.current}`,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  for (const pathSegments of getAllCategoryPaths()) {
    entries.push({
      url: `${base}/category/${pathSegments.join("/")}`,
      changeFrequency: "weekly",
      priority: 0.75,
    });
  }

  for (const post of getBlogPosts()) {
    entries.push({
      url: `${base}/blog/${post.slug.current}`,
      changeFrequency: "monthly",
      priority: 0.65,
    });
  }

  return entries;
}
