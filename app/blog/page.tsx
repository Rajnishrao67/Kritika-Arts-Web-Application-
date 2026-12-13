import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getBlogPosts } from "@/lib/catalog";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ArchFrame } from "@/components/ui/ArchFrame";

export const metadata: Metadata = {
  title: "Sanctum Journal",
  description:
    "Practical guides on Shivling proportions, Makrana marble care, and pure brass pooja lamp maintenance from Kritika Arts.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  const posts = getBlogPosts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Journal" }]} />
      <div className="max-w-2xl mb-10">
        <h1 className="font-display text-3xl sm:text-4xl text-umber">Sanctum Care Journal</h1>
        <p className="mt-2.5 text-base text-umber-muted">
          Practical guides from our Korba studio on choosing Shivling sizes, caring for Makrana
          marble, and maintaining brassware.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {posts.map((post) => (
          <article key={post._id} className="border border-stone bg-white/75 p-6 flex flex-col justify-between">
            <div>
              <Link href={`/blog/${post.slug.current}`} className="block mb-5">
                <ArchFrame shape="chamfer" className="aspect-[16/10]">
                  <Image
                    src={post.coverImage.src}
                    alt={post.coverImage.alt || post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </ArchFrame>
              </Link>
              <p className="text-xs text-umber-muted mb-1.5">
                {post.category} — {post.readMinutes} min read
              </p>
              <h2 className="font-display text-2xl text-umber">
                <Link href={`/blog/${post.slug.current}`} className="hover:text-brass-deep">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm text-umber-muted leading-relaxed">{post.excerpt}</p>
            </div>
            <div className="mt-5 pt-4 border-t border-stone">
              <Link
                href={`/blog/${post.slug.current}`}
                className="text-sm font-medium text-brass-deep underline underline-offset-4 hover:text-umber"
              >
                Read article
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
