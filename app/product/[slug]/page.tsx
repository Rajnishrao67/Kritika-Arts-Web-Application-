import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCategoryByPath,
  getProduct,
  getProducts,
  getRelatedProducts,
  portableTextToPlain,
} from "@/lib/catalog";
import { siteConfig } from "@/lib/env";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug.current }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };

  return {
    title: product.seo.title,
    description: product.seo.description,
    alternates: { canonical: `/product/${product.slug.current}` },
    openGraph: {
      title: product.seo.title,
      description: product.seo.description,
      images: [
        {
          url: product.images[0].src,
          width: product.images[0].width,
          height: product.images[0].height,
          alt: product.images[0].alt || product.title,
        },
      ],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) {
    notFound();
  }

  const categoryMatch = getCategoryByPath(product.categoryPath);
  const relatedProducts = getRelatedProducts(product);

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    ...(categoryMatch?.breadcrumbs.map((b) => ({ label: b.name, href: b.href })) ?? []),
    { label: product.shortTitle },
  ];

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    image: product.images.map((img) => `${siteConfig.siteUrl}${img.src}`),
    description: portableTextToPlain(product.description).join(" "),
    sku: product.sku,
    brand: {
      "@type": "Brand",
      name: "Kritika Arts",
    },
    offers: {
      "@type": "Offer",
      url: `${siteConfig.siteUrl}/product/${product.slug.current}`,
      priceCurrency: "INR",
      price: product.price,
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/PreOrder",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Breadcrumb items={breadcrumbItems} />
      <ProductDetailClient product={product} relatedProducts={relatedProducts} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
    </div>
  );
}
