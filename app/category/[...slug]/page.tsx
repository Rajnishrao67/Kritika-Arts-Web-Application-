import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllCategoryPaths,
  getCategoryByPath,
  getProducts,
} from "@/lib/catalog";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CatalogView } from "@/components/product/CatalogView";

interface CategoryPageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateStaticParams() {
  return getAllCategoryPaths().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const match = getCategoryByPath(slug);
  if (!match) {
    return { title: "Category not found" };
  }
  const canonical = `/category/${match.path.join("/")}`;
  return {
    title: match.node.name,
    description: match.node.description,
    alternates: { canonical },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const match = getCategoryByPath(slug);
  if (!match) {
    notFound();
  }

  const products = getProducts({ categoryPath: match.path });
  const subcategories = (match.node.children ?? []).map((child) => ({
    name: child.name,
    nameHi: child.nameHi,
    href: `/category/${[...match.path, child.slug.current].join("/")}`,
  }));

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    ...match.breadcrumbs.map((b) => ({ label: b.name, href: b.href })),
  ];

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      item: item.href,
    })),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Breadcrumb items={breadcrumbItems} />
      <CatalogView
        products={products}
        title={match.node.name}
        intro={match.node.description}
        subcategories={subcategories}
        categoryNode={match.node}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </div>
  );
}
