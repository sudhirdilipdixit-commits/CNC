import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { client, sanityFetch } from "@/sanity/lib/client";
import { allAuthorSlugsQuery, authorBySlugQuery, blogsByAuthorRefQuery } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import "@/components/atlas/atlas-theme.css";
import "@/components/atlas/blog/blog-theme.css";
import SubHero from "@/components/atlas/blog/SubHero";
import PostGrid from "@/components/atlas/blog/PostGrid";
import FinalCta from "@/components/atlas/blog/FinalCta";
import type { BlogPost } from "@/components/atlas/blog/blogLogic";

/* ── Types ──────────────────────────────────────────────────────────── */

interface Author {
  _id: string;
  name: string;
  slug: { current: string };
  jobTitle?: string;
  qualifications?: string;
  bio?: string;
  avatar?: { asset: { _ref: string } };
  linkedIn?: string;
  twitter?: string;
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
  const slugs = await client.fetch<{ slug: string }[]>(allAuthorSlugsQuery);
  return slugs.map(({ slug }) => ({ slug }));
}

/* ── Metadata ────────────────────────────────────────────────────────── */

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const author = await sanityFetch<Author>({ query: authorBySlugQuery, params: { slug }, revalidate: 3600 });
  if (!author) return { title: "Author | CollegeNCourses" };

  const desc = author.bio || `Articles by ${author.name}${author.jobTitle ? `, ${author.jobTitle}` : ""} at CollegeNCourses.`;
  return {
    title: author.name,
    description: desc,
    alternates: { canonical: `https://collegencourses.com/blog/authors/${slug}` },
    openGraph: { title: author.name, description: desc },
  };
}

/* ── Page ────────────────────────────────────────────────────────────── */

export default async function AuthorPage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  const author = await sanityFetch<Author>({ query: authorBySlugQuery, params: { slug }, revalidate: 3600 });
  if (!author) notFound();

  const raw = await sanityFetch<RawPost[]>({
    query: blogsByAuthorRefQuery,
    params: { authorId: author._id },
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
  const initials = author.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const avatarUrl = author.avatar ? urlFor(author.avatar).width(160).height(160).url() : undefined;

  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    url: `${BASE}/blog/authors/${slug}`,
    ...(author.jobTitle && { jobTitle: author.jobTitle }),
    ...(author.bio && { description: author.bio }),
    worksFor: { "@type": "Organization", name: "CollegeNCourses", url: BASE },
    sameAs: [
      author.linkedIn,
      author.twitter ? `https://x.com/${author.twitter}` : undefined,
    ].filter(Boolean),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE}/blog` },
          { "@type": "ListItem", position: 3, name: author.name, item: `${BASE}/blog/authors/${slug}` },
        ],
      }) }} />

      <div className="atlas-theme blog-page">
        <main id="atlas-main">
          <SubHero
            crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: author.name }]}
            eyebrow="AUTHOR"
            eyebrowIcon="i-users"
            title={author.name}
          >
            <div className="author-card">
              <span className="author-avatar" aria-hidden="true">
                {avatarUrl ? <Image src={avatarUrl} alt="" width={80} height={80} /> : initials}
              </span>
              <div>
                {author.jobTitle && <p className="author-role">{author.jobTitle}</p>}
                {author.qualifications && <p className="author-quals">{author.qualifications}</p>}
                {(author.linkedIn || author.twitter) && (
                  <div className="author-social">
                    {author.linkedIn && (
                      <a className="chip" href={author.linkedIn} target="_blank" rel="noopener noreferrer">
                        <svg className="ico"><use href="#i-linkedin" /></svg> LinkedIn
                      </a>
                    )}
                    {author.twitter && (
                      <a className="chip" href={`https://x.com/${author.twitter}`} target="_blank" rel="noopener noreferrer">
                        @{author.twitter}
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
            {author.bio && <p className="lead" style={{ marginTop: "1.25rem" }}>{author.bio}</p>}
          </SubHero>
          <section className="bl-all" aria-labelledby="author-posts-title">
            <div className="wrap">
              <h2 className="sr-only" id="author-posts-title">Articles by {author.name}</h2>
              <p className="count-line">
                {posts.length} article{posts.length !== 1 ? "s" : ""}
              </p>
              <PostGrid posts={posts} emptyMessage="This author hasn't published an article yet — check back soon." />
            </div>
          </section>
          <FinalCta />
        </main>
      </div>
    </>
  );
}
