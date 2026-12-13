"use client";

import { useMemo, useState } from "react";
import "../atlas-theme.css";
import "./blog-theme.css";
import Hero from "./Hero";
import AllArticles from "./AllArticles";
import TopicExplore from "./TopicExplore";
import FinalCta from "./FinalCta";
import { buildTopics, matchesQuery, sortPosts, type BlogPost, type SortKey } from "./blogLogic";

const INITIAL_COUNT = 9;
const LOAD_BATCH = 6;

export interface BlogClientProps {
  posts: BlogPost[];
}

function scrollToArticles() {
  document.getElementById("articles")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function BlogClient({ posts }: BlogClientProps) {
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("new");
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  const topics = useMemo(() => buildTopics(posts), [posts]);
  const numbering = useMemo(() => {
    const m = new Map<string, number>();
    posts.forEach((p, i) => m.set(p._id, i + 1));
    return m;
  }, [posts]);

  const isFiltering = activeTopic !== null || query.trim() !== "";

  const filtered = useMemo(
    () => posts.filter((p) => (activeTopic === null || p.tag === activeTopic) && matchesQuery(p, query)),
    [posts, activeTopic, query]
  );
  const sorted = useMemo(() => sortPosts(filtered, sort), [filtered, sort]);
  const visiblePosts = isFiltering ? sorted : sorted.slice(0, visibleCount);
  const canLoadMore = !isFiltering && visibleCount < sorted.length;

  function handleTopicSelect(key: string | null) {
    setActiveTopic(key);
  }

  function handleTopicFromExplore(key: string) {
    setActiveTopic(key);
    scrollToArticles();
  }

  function handlePopularSearch(term: string) {
    setQuery(term);
    setActiveTopic(null);
    scrollToArticles();
  }

  function handleReset() {
    setActiveTopic(null);
    setQuery("");
  }

  return (
    <div className="atlas-theme blog-page">
      <main id="atlas-main">
        <Hero
          posts={posts}
          query={query}
          onQueryChange={setQuery}
          onPopularSearch={handlePopularSearch}
        />
        <AllArticles
          topics={topics}
          numbering={numbering}
          activeTopic={activeTopic}
          query={query}
          sort={sort}
          visiblePosts={visiblePosts}
          matchedCount={sorted.length}
          grandTotal={posts.length}
          isFiltering={isFiltering}
          canLoadMore={canLoadMore}
          loadBatch={LOAD_BATCH}
          onTopicSelect={handleTopicSelect}
          onSortChange={setSort}
          onLoadMore={() => setVisibleCount((v) => v + LOAD_BATCH)}
          onReset={handleReset}
        />
        <TopicExplore topics={topics} onTopicSelect={handleTopicFromExplore} />
        <FinalCta />
      </main>
    </div>
  );
}
