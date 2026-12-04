import type { AtlasBlogPost, HomepageAtlasData } from "../types";

const COVER_COLORS = ["var(--p-unsure)", "var(--p-biz)", "var(--peach)"];
const COVER_ICONS = ["i-spark", "i-badge", "i-timer"];

export default function Blog({
  data,
  posts,
  stopNumber,
}: {
  data: HomepageAtlasData["blog"];
  posts: AtlasBlogPost[];
  stopNumber: number;
}) {
  const b = data ?? {};
  if (!posts.length) return null;

  return (
    <section className="section blog" id="blog" aria-labelledby="blog-heading">
      <div className="wrap">
        <span className="stop right" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="prog-head">
          <div className="section-head">
            <h2 id="blog-heading">{b.heading}</h2>
            <p>{b.subheading}</p>
          </div>
          <a className="btn" href={b.readAllUrl || "/blog/"}>{b.readAllLabel || "Read all articles"} <svg className="ico"><use href="#i-arrow" /></svg></a>
        </div>
        <div className="blog-grid">
          {posts.map((post, i) => (
            <article className="card post hit" aria-labelledby={`blog-${post._id}`} key={post._id}>
              <div className="post__cover" style={{ backgroundColor: COVER_COLORS[i % 3] }} aria-hidden="true">
                <span className="icon-tile"><svg className="ico"><use href={`#${COVER_ICONS[i % 3]}`} /></svg></span>
                {post.tag && <span className="chip">{post.tag}</span>}
              </div>
              <div className="post__body">
                <h3 id={`blog-${post._id}`}><a href={`/blog/${post.slug.current}`}>{post.title}</a></h3>
                {post.excerpt && <p>{post.excerpt}</p>}
                <span className="read" aria-hidden="true">Read article <svg className="ico"><use href="#i-arrow" /></svg></span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
