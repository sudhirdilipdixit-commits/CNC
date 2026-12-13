import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { client, sanityFetch } from "@/sanity/lib/client";
import { allCategorySlugsQuery, categoryBySlugQuery, blogsByCategoryQuery } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import "@/components/atlas/atlas-theme.css";
import "@/components/atlas/blog/blog-theme.css";
import SubHero from "@/components/atlas/blog/SubHero";
import PostGrid from "@/components/atlas/blog/PostGrid";
import FinalCta from "@/components/atlas/blog/FinalCta";
import type { BlogPost } from "@/components/atlas/blog/blogLogic";

/* ── Types ──────────────────────────────────────────────────────────── */

interface BlogCategory {
  _id: string;
  name: string;
  slug: { current: string };
  description?: string;
  coverImage?: { asset: { _ref: string } };
}

interface RawPost {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  coverImage?: { asset: { _ref: string } };
  tag?: string;
  readTime?: string;
  publishedAt?: string;
  author?: string;
}

/* ── Static params ───────────────────────────────────────────────────── */

export async function generateStaticParams() {
  const slugs = await client.fetch<{ slug: string }[]>(allCategorySlugsQuery);
  return slugs.map(({ slug }) => ({ slug }));
}

/* ── Metadata ────────────────────────────────────────────────────────── */

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const cat = await sanityFetch<BlogCategory>({ query: categoryBySlugQuery, params: { slug }, revalidate: 3600 });
  if (!cat) return { title: "Category | CollegeNCourses" };

  const desc = cat.description || `Browse all ${cat.name} articles on CollegeNCourses — expert education insights for Indian MBA aspirants.`;
  return {
    title: cat.name,
    description: desc,
    alternates: { canonical: `https://collegencourses.com/blog/category/${slug}` },
    openGraph: { title: cat.name, description: desc },
  };
}

/* ── Page ────────────────────────────────────────────────────────────── */

export default async function CategoryPage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  const cat = await sanityFetch<BlogCategory>({ query: categoryBySlugQuery, params: { slug }, revalidate: 3600 });
  if (!cat) notFound();

  const raw = await sanityFetch<RawPost[]>({
    query: blogsByCategoryQuery,
    params: { categoryId: cat._id },
    revalidate: 3600,
  });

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

  const BASE = "https://collegencourses.com";

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${cat.name} — CollegeNCourses Blog`,
    description: cat.description,
    url: `${BASE}/blog/category/${slug}`,
    hasPart: raw.slice(0, 10).map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${BASE}/blog/${p.slug.current}`,
      ...(p.publishedAt && { datePublished: p.publishedAt }),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE}/blog` },
          { "@type": "ListItem", position: 3, name: cat.name, item: `${BASE}/blog/category/${slug}` },
        ],
      }) }} />

      <div className="atlas-theme blog-page">
        <main id="atlas-main">
          <SubHero
            crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: cat.name }]}
            eyebrow="CATEGORY"
            eyebrowIcon="i-compass"
            title={cat.name}
            lead={cat.description}
          />
          <section className="bl-all" aria-labelledby="cat-posts-title">
            <div className="wrap">
              <h2 className="sr-only" id="cat-posts-title">{cat.name} articles</h2>
              <p className="count-line">
                {posts.length} article{posts.length !== 1 ? "s" : ""}
              </p>
              <PostGrid posts={posts} emptyMessage="Check back soon — we're adding new guides to this category regularly." />
            </div>
          </section>
          <FinalCta />
        </main>
      </div>
    </>
  );
}
