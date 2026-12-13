import type { Metadata } from "next";
import { getProducts, getCategoryTree } from "@/lib/catalog";
import { CatalogView } from "@/components/product/CatalogView";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "All Offerings",
  description:
    "Browse handcrafted Makrana marble idols, pure brass Akhand Jyot lamps, Karungali malas, and custom black granite shilalekh from Kritika Arts.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  const products = getProducts();
  const categories = getCategoryTree().map((c) => ({
    name: c.name,
    nameHi: c.nameHi,
    href: `/category/${c.slug.current}`,
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "All Offerings" }]} />
      <CatalogView
        products={products}
        title="All Sacred Offerings"
        intro="Every handcrafted idol, brass pooja vessel, sacred mala, and customized granite shilalekh currently open for online order."
        subcategories={categories}
      />
    </div>
  );
}
