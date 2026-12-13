import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { sanityFetch, client } from "@/sanity/lib/client";
import {
  blogBySlugQuery,
  relatedBlogPostsQuery,
  relatedBlogPostsByCategoryQuery,
  allBlogSlugsQuery,
} from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import "@/components/atlas/atlas-theme.css";
import "@/components/atlas/blog/blog-theme.css";
import SubHero from "@/components/atlas/blog/SubHero";
import PostGrid from "@/components/atlas/blog/PostGrid";
import FinalCta from "@/components/atlas/blog/FinalCta";
import BlogProgressBar from "./BlogProgressBar";
import BlogSidebarClient from "./BlogSidebarClient";
import { formatDate, type BlogPost as BlogPostCard } from "@/components/atlas/blog/blogLogic";

/* ── Types ──────────────────────────────────────────────────────────── */

interface BlockChild {
  _type: string;
  text?: string;
}

interface ContentBlock {
  _type: string;
  _key: string;
  style?: string;
  children?: BlockChild[];
  asset?: { _ref: string };
  alt?: string;
}

interface BlogPost {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  coverImage?: { asset: { _ref: string }; alt?: string };
  tag?: string;
  readTime?: string;
  publishedAt?: string;
  author?: string;
  // Phase 2 fields
  updatedAt?: string;
  authorData?: { name: string; slug: string; jobTitle?: string; linkedIn?: string; twitter?: string };
  category?: { _id: string; name: string; slug: string };
  focusKeyword?: string;
  keywords?: string[];
  noIndex?: boolean;
  faqs?: { question: string; answer: string }[];
  wordCount?: number;
  // Phase 4 fields
  contentType?: "guide" | "tutorial" | "listicle" | "review" | "news";
  about?: { entity: string; url?: string };
  mentions?: { entity: string; url?: string }[];
  howToSteps?: { name: string; text: string }[];
  body?: ContentBlock[];
  seo?: { title?: string; description?: string; ogImage?: { asset: { _ref: string } } };
}

interface RelatedPost {
  _id: string;
  title: string;
  slug: { current: string };
  coverImage?: { asset: { _ref: string } };
  tag?: string;
  readTime?: string;
  publishedAt?: string;
}

/* ── Helpers ─────────────────────────────────────────────────────────── */

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function blockText(block: ContentBlock): string {
  return (block.children ?? [])
    .filter((c) => c._type === "span")
    .map((c) => c.text ?? "")
    .join("");
}

function extractHeadings(body: ContentBlock[]) {
  return body
    .filter((b) => b._type === "block" && (b.style === "h2" || b.style === "h3"))
    .map((b) => ({ id: slugify(blockText(b)), label: blockText(b) }))
    .filter((h) => h.id && h.label);
}

/* ── Portable Text components ────────────────────────────────────────── */

const ptComponents: PortableTextComponents = {
  types: {
    image: ({ value }: { value: ContentBlock }) => (
      <figure>
        <Image
          src={urlFor(value as Parameters<typeof urlFor>[0]).width(720).url()}
          alt={value.alt || ""}
          width={720}
          height={405}
          style={{ width: "100%", height: "auto" }}
        />
      </figure>
    ),
  },
  block: {
    h2: ({ children, value }) => {
      const id = slugify(blockText(value as ContentBlock));
      return <h2 id={id}>{children}</h2>;
    },
    h3: ({ children, value }) => {
      const id = slugify(blockText(value as ContentBlock));
      return <h3 id={id}>{children}</h3>;
    },
    blockquote: ({ children }) => (
      <div className="pull-quote">
        <p>{children}</p>
      </div>
    ),
    normal: ({ children }) => <p>{children}</p>,
  },
  marks: {
    link: ({ children, value }) => (
      <a
        href={(value as { href?: string }).href || "#"}
        target={(value as { blank?: boolean }).blank ? "_blank" : undefined}
        rel={(value as { blank?: boolean }).blank ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    ),
    strong: ({ children }) => <strong>{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
  },
};

/* ── Static params ───────────────────────────────────────────────────── */

export async function generateStaticParams() {
  const slugs = await client.fetch<{ slug: string }[]>(allBlogSlugsQuery);
  return slugs.map(({ slug }) => ({ slug }));
}

/* ── Metadata ────────────────────────────────────────────────────────── */

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const post = await sanityFetch<BlogPost>({
    query: blogBySlugQuery,
    params: { slug },
    revalidate: 3600,
  });
  if (!post) return { title: "Blog | CollegeNCourses" };

  const seoTitle = post.seo?.title || `${post.title} | CollegeNCourses`;
  const seoDesc = post.seo?.description || post.excerpt || "";
  const ogImage = post.seo?.ogImage
    ? urlFor(post.seo.ogImage).width(1200).height(630).url()
    : post.coverImage
    ? urlFor(post.coverImage).width(1200).height(630).url()
    : undefined;

  const BASE = "https://collegencourses.com";
  return {
    title: seoTitle,
    description: seoDesc,
    alternates: {
      canonical: `${BASE}/blog/${slug}`,
    },
    openGraph: {
      type: "article" as const,
      title: seoTitle,
      description: seoDesc,
      url: `${BASE}/blog/${slug}`,
      ...(post.publishedAt && { publishedTime: post.publishedAt }),
      authors: [post.author || "CollegeNCourses Editorial"],
      ...(post.tag && { tags: [post.tag] }),
      ...(ogImage && { images: [{ url: ogImage, width: 1200, height: 630 }] }),
    },
    twitter: {
      card: "summary_large_image" as const,
      ...(ogImage && { images: [ogImage] }),
    },
    ...(post.noIndex && { robots: { index: false, follow: false } }),
  };
}

/* ── Page ────────────────────────────────────────────────────────────── */

export default async function BlogPostPage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  const post = await sanityFetch<BlogPost>({
    query: blogBySlugQuery,
    params: { slug },
    tags: [`blog:${slug}`],
  });

  if (!post) notFound();

  // Prefer same-category related posts; fall back to newest
  const related = await sanityFetch<RelatedPost[]>(
    post.category?._id
      ? { query: relatedBlogPostsByCategoryQuery, params: { slug, categoryId: post.category._id }, revalidate: 3600 }
      : { query: relatedBlogPostsQuery, params: { slug }, revalidate: 3600 }
  );

  const relatedCards: BlogPostCard[] = related.map((rp) => ({
    _id: rp._id,
    title: rp.title,
    slug: rp.slug.current,
    tag: rp.tag,
    readTime: rp.readTime,
    publishedAt: rp.publishedAt,
    imageUrl: rp.coverImage ? urlFor(rp.coverImage).width(800).height(450).url() : undefined,
  }));

  const tocItems = post.body ? extractHeadings(post.body) : [];
  const byline = post.author || "CollegeNCourses Editorial";
  const BASE = "https://collegencourses.com";
  const postUrl = `${BASE}/blog/${slug}`;
  const ogImageUrl = post.seo?.ogImage
    ? urlFor(post.seo.ogImage).width(1200).height(630).url()
    : post.coverImage
    ? urlFor(post.coverImage).width(1200).height(630).url()
    : undefined;
  const coverUrl = post.coverImage ? urlFor(post.coverImage).width(960).height(540).url() : undefined;
  const initials = byline.split(" ").map((w) => w[0]).join("").slice(0, 3).toUpperCase();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": post.contentType === "news" ? "NewsArticle" : "BlogPosting",
          headline: post.title,
          description: post.seo?.description || post.excerpt || "",
          ...(ogImageUrl && { image: [ogImageUrl] }),
          datePublished: post.publishedAt,
          dateModified: post.updatedAt || post.publishedAt,
          author: {
            "@type": "Person",
            name: post.authorData?.name || byline,
            ...(post.authorData?.linkedIn && { sameAs: [post.authorData.linkedIn] }),
            ...(post.authorData?.jobTitle && { jobTitle: post.authorData.jobTitle }),
          },
          publisher: {
            "@type": "Organization",
            name: "CollegeNCourses",
            logo: { "@type": "ImageObject", url: `${BASE}/logo.webp` },
          },
          mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
          ...(post.keywords?.length
            ? { keywords: post.keywords.join(", ") }
            : post.tag
            ? { keywords: post.tag }
            : {}),
          articleSection: post.category?.name || post.tag,
          ...(post.wordCount && { wordCount: post.wordCount }),
          // GEO: entity signals for AI knowledge graph
          ...(post.about?.entity && {
            about: {
              "@type": "Thing",
              name: post.about.entity,
              ...(post.about.url && { sameAs: post.about.url }),
            },
          }),
          ...(post.mentions?.length && {
            mentions: post.mentions.map((m) => ({
              "@type": "Thing",
              name: m.entity,
              ...(m.url && { sameAs: m.url }),
            })),
          }),
          // AEO: speakable — marks intro and excerpt as voice-readable
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: [".lead", "#articleBody > p:first-of-type"],
          },
        }) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: BASE },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE}/blog` },
            { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
          ],
        }) }}
      />
      {post.faqs && post.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: post.faqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }) }}
        />
      )}
      {post.contentType === "tutorial" && post.howToSteps && post.howToSteps.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: post.title,
            description: post.seo?.description || post.excerpt || "",
            ...(ogImageUrl && { image: ogImageUrl }),
            step: post.howToSteps.map((s, i) => ({
              "@type": "HowToStep",
              position: i + 1,
              name: s.name,
              text: s.text,
              url: `${postUrl}#step-${i + 1}`,
            })),
          }) }}
        />
      )}

      <div className="atlas-theme blog-page">
        <BlogProgressBar />
        <main id="atlas-main">
          <SubHero
            crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]}
            eyebrow={post.tag}
            eyebrowIcon="i-book"
            title={post.title}
            lead={post.excerpt}
          >
            <div className="byline">
              <span className="byline__avatar">{initials}</span>
              <div>
                <div className="byline__name">{byline}</div>
                <div className="byline__role">CollegeNCourses Editorial Team</div>
              </div>
              <div className="byline__stats">
                {post.readTime && (
                  <span>
                    <svg className="ico"><use href="#i-timer" /></svg>
                    {post.readTime}
                  </span>
                )}
                {post.publishedAt && (
                  <span>
                    <svg className="ico"><use href="#i-cal" /></svg>
                    {formatDate(post.publishedAt)}
                  </span>
                )}
              </div>
            </div>
            {coverUrl && (
              <div className="cover-frame">
                <Image
                  src={coverUrl}
                  alt={post.coverImage?.alt || post.title}
                  width={960}
                  height={540}
                  priority
                  style={{ width: "100%", height: "auto" }}
                />
              </div>
            )}
          </SubHero>

          <div className="wrap">
            <div className="article-layout">
              <div>
                <article className="article-body" id="articleBody">
                  {post.body ? (
                    <PortableText value={post.body} components={ptComponents} />
                  ) : (
                    <p>No content yet.</p>
                  )}
                </article>

                {post.faqs && post.faqs.length > 0 && (
                  <section className="article-faqs" aria-label="Frequently Asked Questions">
                    <h2>Frequently asked questions</h2>
                    <div className="qa">
                      {post.faqs.map((faq, i) => (
                        <details key={i}>
                          <summary>
                            <h3>{faq.question}</h3>
                            <span className="plus" aria-hidden="true">
                              <svg className="ico" style={{ width: ".9rem", height: ".9rem" }}><use href="#i-plus" /></svg>
                            </span>
                          </summary>
                          <div className="ans">
                            <p>{faq.answer}</p>
                          </div>
                        </details>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              <BlogSidebarClient items={tocItems} />
            </div>
          </div>

          {relatedCards.length > 0 && (
            <section className="bl-all" aria-labelledby="related-title">
              <div className="wrap">
                <h2 className="bl-label" id="related-title">Related reading</h2>
                <div style={{ marginTop: "1.25rem" }}>
                  <PostGrid posts={relatedCards} emptyMessage="" />
                </div>
              </div>
            </section>
          )}

          <FinalCta />
        </main>
      </div>
    </>
  );
}
