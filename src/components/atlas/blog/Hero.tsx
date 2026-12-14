"use client";

import { useState } from "react";
import Link from "next/link";
import { PERSONAS, pickPathPosts, type BlogPost } from "./blogLogic";

export interface HeroProps {
  posts: BlogPost[];
}

export default function Hero({ posts }: HeroProps) {
  const [activePersona, setActivePersona] = useState<string | null>(null);

  const persona = PERSONAS.find((p) => p.key === activePersona);
  const routePosts = persona ? pickPathPosts(persona, posts) : [];

  return (
    <section className="bl-hero" aria-labelledby="blog-title">
      <div className="wrap">
        <div>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Blog</span>
          </nav>
          <p className="eyebrow">
            <i>
              <svg className="ico"><use href="#i-book" /></svg>
            </i>
            Insights &amp; guides
          </p>
          <h1 id="blog-title">
            <mark>Honest</mark> writing on Indian higher education.
          </h1>
          <p className="bl-lead">
            Plain-English guides to Online, Distance and Executive MBAs: what they cost, who they
            suit, and the questions worth asking before you enrol.
          </p>
        </div>

        <aside className="paths" aria-labelledby="paths-title">
          <div className="paths__head">
            <p>Reading paths</p>
            <h2 id="paths-title">Not sure where to start? Tell us who you are.</h2>
          </div>
          <div className="paths__pick" role="group" aria-label="Choose your situation">
            {PERSONAS.map((p) => (
              <button
                key={p.key}
                type="button"
                className="who"
                aria-pressed={activePersona === p.key}
                style={{ ["--c" as string]: p.color }}
                onClick={() => setActivePersona((cur) => (cur === p.key ? null : p.key))}
              >
                <span>
                  <svg className="ico"><use href={`#${p.icon}`} /></svg>
                </span>
                {p.label}
              </button>
            ))}
          </div>
          {persona ? (
            <ol className="route-list" aria-live="polite">
              {routePosts.map((post) => (
                <li key={post._id}>
                  <div>
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    <small>
                      {post.readTime ?? "A quick read"}
                      {post.tag ? ` · ${post.tag}` : ""}
                    </small>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p className="route-hint">Pick one and we’ll line up three articles to read, in order.</p>
          )}
        </aside>
      </div>
    </section>
  );
}
