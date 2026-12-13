"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PERSONAS, pickPathPosts, type BlogPost } from "./blogLogic";

const POPULAR_SEARCHES = ["accreditation", "working professionals", "employers"];

export interface HeroProps {
  posts: BlogPost[];
  query: string;
  onQueryChange: (q: string) => void;
  onPopularSearch: (q: string) => void;
}

export default function Hero({ posts, query, onQueryChange, onPopularSearch }: HeroProps) {
  const [activePersona, setActivePersona] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const tag = (document.activeElement?.tagName ?? "").toLowerCase();
      if (e.key === "/" && tag !== "input" && tag !== "textarea" && tag !== "select") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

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

          <form className="bl-search" role="search" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="q">Search the blog</label>
            <div className="bl-search__box">
              <svg className="ico"><use href="#i-search" /></svg>
              <input
                id="q"
                ref={inputRef}
                type="search"
                placeholder="Try “accreditation” or “working professionals”"
                autoComplete="off"
                aria-describedby="result-status"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") onQueryChange("");
                }}
              />
              {query && (
                <button
                  type="button"
                  className="bl-search__clear"
                  aria-label="Clear search"
                  onClick={() => {
                    onQueryChange("");
                    inputRef.current?.focus();
                  }}
                >
                  <svg className="ico"><use href="#i-x" /></svg>
                </button>
              )}
              <kbd aria-hidden="true">/</kbd>
            </div>
          </form>
          <div className="bl-popular">
            <span>Popular:</span>
            {POPULAR_SEARCHES.map((term) => (
              <button key={term} type="button" onClick={() => onPopularSearch(term)}>
                {term.charAt(0).toUpperCase() + term.slice(1)}
              </button>
            ))}
          </div>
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
