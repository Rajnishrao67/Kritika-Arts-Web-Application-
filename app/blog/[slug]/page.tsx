import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getBlogPost, getBlogPosts } from "@/lib/catalog";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { PortableTextBlocks } from "@/components/ui/PortableTextBlocks";

export async function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug.current }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Article not found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug.current}` },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Journal", href: "/blog" },
          { label: post.title },
        ]}
      />

      <header className="mb-8 space-y-3">
        <p className="text-xs text-umber-muted">
          {post.category} — Published {post.publishedAt} ({post.readMinutes} min read)
        </p>
        <h1 className="font-display text-3xl sm:text-4xl text-umber leading-tight">
          {post.title}
        </h1>
        <p className="text-base text-umber-muted max-w-[65ch]">{post.excerpt}</p>
      </header>

      <ArchFrame shape="chamfer" className="aspect-[16/9] mb-10">
        <Image
          src={post.coverImage.src}
          alt={post.coverImage.alt || post.title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 896px"
          className="object-cover"
        />
      </ArchFrame>

      <PortableTextBlocks blocks={post.body} />

      <footer className="mt-12 border-t border-stone pt-6 flex items-center justify-between">
        <Link href="/blog" className="text-sm font-medium text-brass-deep underline underline-offset-4">
          Back to all articles
        </Link>
        <Link href="/shop" className="rounded-sm bg-brass px-5 py-2.5 text-sm font-medium text-umber">
          Explore offerings
        </Link>
      </footer>
    </article>
  );
}
