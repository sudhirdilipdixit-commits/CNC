import type { Metadata } from "next";
import { sanityFetch } from "@/sanity/lib/client";
import { blogListQuery } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import BlogClient from "@/components/atlas/blog/BlogClient";
import type { BlogPost } from "@/components/atlas/blog/blogLogic";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Blog | CollegeNCourses",
  description:
    "Expert insights on online MBA programmes, career strategy, accreditation updates, and everything working professionals need to make smarter education decisions.",
  alternates: {
    canonical: "https://collegencourses.com/blog",
  },
};

interface RawPost {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  coverImage?: { asset: { _ref: string }; _type: string };
  tag?: string;
  readTime?: string;
  publishedAt?: string;
  author?: string;
}

export default async function BlogIndexPage() {
  const raw = await sanityFetch<RawPost[]>({ query: blogListQuery, revalidate: 300 });

  const posts: BlogPost[] = raw.map((p) => ({
    _id: p._id,
    title: p.title,
    slug: p.slug.current,
    excerpt: p.excerpt,
    tag: p.tag,
    readTime: p.readTime,
    publishedAt: p.publishedAt,
    author: p.author,
    imageUrl: p.coverImage ? urlFor(p.coverImage).width(800).height(450).url() : undefined,
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://collegencourses.com" },
              { "@type": "ListItem", position: 2, name: "Blog", item: "https://collegencourses.com/blog" },
            ],
          }),
        }}
      />
      <BlogClient posts={posts} />
    </>
  );
}
