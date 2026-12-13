import Image from "next/image";
import Link from "next/link";
import { splitHighlight, formatDate, type BlogPost, type Topic } from "./blogLogic";

export interface PostCardProps {
  post: BlogPost;
  topic?: Topic;
  number: number;
  query: string;
}

export default function PostCard({ post, topic, number, query }: PostCardProps) {
  const n = String(number).padStart(2, "0");
  const titleParts = splitHighlight(post.title, query);
  const excerptParts = post.excerpt ? splitHighlight(post.excerpt, query) : [];

  return (
    <article className="card bpost hit" aria-labelledby={`p-${post._id}`}>
      <div className="bpost__cover" style={{ ["--c" as string]: topic?.color ?? "var(--peach)" }} aria-hidden="true">
        {post.imageUrl ? (
          <Image
            src={post.imageUrl}
            alt=""
            fill
            style={{ objectFit: "cover" }}
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          />
        ) : (
          <span className="word">{topic?.word ?? "Guide"}</span>
        )}
        <span className="num">No. {n}</span>
        <span className="icon-tile">
          <svg className="ico"><use href={`#${topic?.icon ?? "i-book"}`} /></svg>
        </span>
        {post.tag && <span className="chip">{post.tag}</span>}
      </div>
      <div className="bpost__body">
        {post.tag && (
          <div className="tags">
            <span className="tag">{post.tag}</span>
          </div>
        )}
        <h3 id={`p-${post._id}`}>
          <Link href={`/blog/${post.slug}`}>
            {titleParts.map((part, i) =>
              part.hit ? <mark key={i}>{part.text}</mark> : <span key={i}>{part.text}</span>
            )}
          </Link>
        </h3>
        {post.excerpt && (
          <p className="ex">
            {excerptParts.map((part, i) =>
              part.hit ? <mark key={i}>{part.text}</mark> : <span key={i}>{part.text}</span>
            )}
          </p>
        )}
        <span className="grow" />
        <div className="meta">
          <p className="meta__info">
            {post.publishedAt && (
              <span>
                <svg className="ico"><use href="#i-cal" /></svg>
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              </span>
            )}
            {post.readTime && (
              <span>
                <svg className="ico"><use href="#i-timer" /></svg>
                {post.readTime}
              </span>
            )}
          </p>
          <span className="go" aria-hidden="true">
            <svg className="ico"><use href="#i-arrow" /></svg>
          </span>
        </div>
      </div>
    </article>
  );
}
