// Pure data-shaping helpers for the Atlas blog index. No Sanity/React imports
// here so this stays easy to unit-test and reuse between server and client.

export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  tag?: string;
  readTime?: string;
  publishedAt?: string;
  author?: string;
  imageUrl?: string;
}

export interface Topic {
  key: string;
  name: string;
  color: string;
  icon: string;
  word: string;
  blurb: string;
  count: number;
}

export type SortKey = "new" | "old" | "quick";

const TOPIC_PALETTE = [
  { color: "var(--peach)", icon: "i-laptop" },
  { color: "var(--p-biz)", icon: "i-trend" },
  { color: "var(--p-grad)", icon: "i-bank" },
  { color: "var(--p-pro)", icon: "i-compass" },
  { color: "var(--p-unsure)", icon: "i-spark" },
];

function shortWord(tag: string): string {
  const first = tag.trim().split(/\s+/)[0];
  return first.length > 10 ? first.slice(0, 10) : first;
}

// Builds the "topic" chip/explore-band data from whatever tags actually
// appear on published posts — there is no fixed taxonomy on the live site,
// so topics are discovered from content rather than hard-coded.
export function buildTopics(posts: BlogPost[]): Topic[] {
  const counts = new Map<string, number>();
  posts.forEach((p) => {
    if (!p.tag) return;
    counts.set(p.tag, (counts.get(p.tag) ?? 0) + 1);
  });
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([tag, count], i) => {
      const palette = TOPIC_PALETTE[i % TOPIC_PALETTE.length];
      return {
        key: tag,
        name: tag,
        color: palette.color,
        icon: palette.icon,
        word: shortWord(tag),
        blurb: `Guides and explainers filed under “${tag}.”`,
        count,
      };
    });
}

export interface Persona {
  key: string;
  label: string;
  icon: string;
  color: string;
  keywords: string[];
}

export const PERSONAS: Persona[] = [
  {
    key: "pro",
    label: "Working professional",
    icon: "i-briefcase",
    color: "var(--p-pro)",
    keywords: ["professional", "career", "job", "work", "promotion", "paycheck", "employer"],
  },
  {
    key: "grad",
    label: "Recent graduate",
    icon: "i-cap",
    color: "var(--p-grad)",
    keywords: ["graduate", "bachelor", "fresher", "specialization", "degree", "college"],
  },
  {
    key: "biz",
    label: "Business owner",
    icon: "i-store",
    color: "var(--p-biz)",
    keywords: ["entrepreneur", "business", "start-up", "startup", "founder", "family business"],
  },
  {
    key: "unsure",
    label: "Still exploring",
    icon: "i-compass",
    color: "var(--p-unsure)",
    keywords: ["accreditation", "basics", "online mba", "popular", "guide", "compare"],
  },
];

// Scores posts by keyword overlap with a persona, falling back to the
// latest posts overall so a path is never empty even on a small blog.
export function pickPathPosts(persona: Persona, posts: BlogPost[], count = 3): BlogPost[] {
  const scored = posts.map((p) => {
    const hay = `${p.title} ${p.excerpt ?? ""} ${p.tag ?? ""}`.toLowerCase();
    const score = persona.keywords.reduce((s, kw) => (hay.includes(kw) ? s + 1 : s), 0);
    return { p, score };
  });
  const byDateDesc = (a: BlogPost, b: BlogPost) =>
    (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");

  const matched = scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score || (byDateDesc(a.p, b.p) ? -1 : 1))
    .map((s) => s.p);

  if (matched.length >= count) return matched.slice(0, count);

  const rest = posts
    .filter((p) => !matched.includes(p))
    .slice()
    .sort(byDateDesc);
  return [...matched, ...rest].slice(0, count);
}

export function matchesQuery(post: BlogPost, q: string): boolean {
  if (!q) return true;
  const hay = `${post.title} ${post.excerpt ?? ""} ${post.tag ?? ""}`.toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => hay.includes(w));
}

function readMinutes(readTime?: string): number {
  if (!readTime) return 0;
  const m = readTime.match(/\d+/);
  return m ? parseInt(m[0], 10) : 0;
}

export function sortPosts(posts: BlogPost[], sort: SortKey): BlogPost[] {
  const copy = posts.slice();
  copy.sort((a, b) => {
    if (sort === "quick") {
      return readMinutes(a.readTime) - readMinutes(b.readTime) ||
        (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");
    }
    return sort === "old"
      ? (a.publishedAt ?? "").localeCompare(b.publishedAt ?? "")
      : (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");
  });
  return copy;
}

export function formatDate(iso?: string): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// Splits text on the search query so callers can wrap matches in <mark>
// without dangerouslySetInnerHTML.
export function splitHighlight(text: string, q: string): { text: string; hit: boolean }[] {
  if (!q) return [{ text, hit: false }];
  const words = q
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 1)
    .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!words.length) return [{ text, hit: false }];
  const wholeWordRe = new RegExp(`^(${words.join("|")})$`, "i");
  const parts = text.split(new RegExp(`(${words.join("|")})`, "gi"));
  return parts.filter((p) => p !== "").map((p) => ({ text: p, hit: wholeWordRe.test(p) }));
}
