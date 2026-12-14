"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import LeadCTAButton from "@/components/forms/LeadCTAButton";
import PostCard from "./PostCard";
import type { BlogPost, SortKey, Topic } from "./blogLogic";

const POPULAR_SEARCHES = ["accreditation", "working professionals", "employers"];

export interface AllArticlesProps {
  topics: Topic[];
  activeTopic: string | null;
  query: string;
  onQueryChange: (q: string) => void;
  onPopularSearch: (q: string) => void;
  sort: SortKey;
  visiblePosts: BlogPost[];
  matchedCount: number;
  grandTotal: number;
  isFiltering: boolean;
  canLoadMore: boolean;
  loadBatch: number;
  onTopicSelect: (key: string | null) => void;
  onSortChange: (sort: SortKey) => void;
  onLoadMore: () => void;
  onReset: () => void;
}

function useColumns() {
  const [cols, setCols] = useState(1);
  useEffect(() => {
    function update() {
      setCols(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return cols;
}

export default function AllArticles({
  topics,
  activeTopic,
  query,
  onQueryChange,
  onPopularSearch,
  sort,
  visiblePosts,
  matchedCount,
  grandTotal,
  isFiltering,
  canLoadMore,
  loadBatch,
  onTopicSelect,
  onSortChange,
  onLoadMore,
  onReset,
}: AllArticlesProps) {
  const cols = useColumns();
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting), {
      rootMargin: "-80px 0px 0px 0px",
    });
    io.observe(sentinel);
    return () => io.disconnect();
  }, []);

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

  const topicByKey = new Map(topics.map((t) => [t.key, t]));
  const ctaAt = cols === 2 ? 4 : 3;

  type GridItem = { kind: "post"; post: BlogPost } | { kind: "cta" };
  const items: GridItem[] = visiblePosts.map((post) => ({ kind: "post", post }));
  if (visiblePosts.length > 0) {
    items.splice(Math.min(ctaAt, items.length), 0, { kind: "cta" });
  }

  const resultStatus = !isFiltering ? (
    <>
      Showing <b>{visiblePosts.length}</b> of <b>{grandTotal}</b> articles, newest first
    </>
  ) : (
    <>
      <b>{matchedCount}</b> article{matchedCount === 1 ? "" : "s"}
      {activeTopic ? (
        <>
          {" "}in <b>{activeTopic}</b>
        </>
      ) : null}
      {query ? (
        <>
          {" "}for “<b>{query}</b>”
        </>
      ) : null}
    </>
  );

  return (
    <section className="bl-all" id="articles" aria-labelledby="all-title">
      <div className="wrap">
        <h2 className="bl-label" id="all-title">All articles</h2>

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

        <div ref={sentinelRef} style={{ height: 1 }} />
        <div className={`toolbar${stuck ? " stuck" : ""}`}>
          <div className="toolbar__row">
            <div className="topics" role="group" aria-label="Filter by topic">
              <button
                type="button"
                className="topic"
                aria-pressed={activeTopic === null}
                onClick={() => onTopicSelect(null)}
              >
                All topics
              </button>
              {topics.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  className="topic"
                  aria-pressed={activeTopic === t.key}
                  style={{ ["--c" as string]: t.color }}
                  onClick={() => onTopicSelect(t.key)}
                >
                  <i />
                  {t.name}
                </button>
              ))}
            </div>
            <div className="sort">
              <label htmlFor="sort" className="sr-only">Sort articles</label>
              <select id="sort" value={sort} onChange={(e) => onSortChange(e.target.value as SortKey)}>
                <option value="new">Newest first</option>
                <option value="old">Oldest first</option>
                <option value="quick">Quick reads first</option>
              </select>
            </div>
          </div>
        </div>

        <div className="status">
          <p id="result-status" role="status" aria-live="polite">{resultStatus}</p>
          {isFiltering && (
            <button type="button" className="reset" onClick={onReset}>Clear filters</button>
          )}
        </div>

        {visiblePosts.length > 0 ? (
          <ul className="bgrid" id="grid">
            {items.map((item) =>
              item.kind === "cta" ? (
                <li className="cta-row" key="cta">
                  <aside className="cta-card on-navy" aria-label="Free counselling">
                    <div>
                      <p className="k">Free counselling</p>
                      <h3>Reading in circles? Get a straight answer.</h3>
                      <p>
                        Tell a senior counsellor your degree, job and budget. You’ll get a
                        shortlist that fits, not a sales pitch.
                      </p>
                    </div>
                    <div className="acts">
                      <LeadCTAButton
                        label="Get Free Guidance"
                        source="blog-all-articles-cta"
                        className="btn btn--primary"
                      />
                      <Link className="btn btn--ghost" href="/#ai-counsellor">Try the AI Counsellor</Link>
                    </div>
                  </aside>
                </li>
              ) : (
                <li key={item.post._id}>
                  <PostCard
                    post={item.post}
                    topic={item.post.tag ? topicByKey.get(item.post.tag) : undefined}
                    query={query}
                  />
                </li>
              )
            )}
          </ul>
        ) : (
          <div className="empty">
            <span className="icon-tile">
              <svg className="ico"><use href="#i-search" /></svg>
            </span>
            <h3>No articles match that yet</h3>
            <p>Try a broader word, pick another topic, or ask a counsellor. Most questions we get have a quick answer.</p>
            <div className="row">
              <button type="button" className="btn btn--sm" onClick={onReset}>Show all articles</button>
              <Link className="btn btn--primary btn--sm" href="/contact/#enquiry">Ask a counsellor</Link>
            </div>
          </div>
        )}

        {!isFiltering && canLoadMore && (
          <div className="more">
            <div className="load-meter" aria-hidden="true">
              <i style={{ width: `${Math.round((visiblePosts.length / grandTotal) * 100)}%` }} />
            </div>
            <p>
              You’ve seen <b>{visiblePosts.length}</b> of <b>{grandTotal}</b> articles
            </p>
            <button type="button" className="btn" onClick={onLoadMore}>
              Load {Math.min(loadBatch, grandTotal - visiblePosts.length)} more articles{" "}
              <svg className="ico"><use href="#i-plus" /></svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
