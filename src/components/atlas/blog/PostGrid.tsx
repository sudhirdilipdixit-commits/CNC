import PostCard from "./PostCard";
import { buildTopics, type BlogPost } from "./blogLogic";

export interface PostGridProps {
  posts: BlogPost[];
  emptyMessage: string;
}

export default function PostGrid({ posts, emptyMessage }: PostGridProps) {
  if (posts.length === 0) {
    return (
      <div className="empty">
        <span className="icon-tile">
          <svg className="ico"><use href="#i-search" /></svg>
        </span>
        <h3>Nothing published here yet</h3>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  const topics = buildTopics(posts);
  const topicByKey = new Map(topics.map((t) => [t.key, t]));

  return (
    <ul className="bgrid">
      {posts.map((post, i) => (
        <li key={post._id}>
          <PostCard
            post={post}
            topic={post.tag ? topicByKey.get(post.tag) : undefined}
            number={i + 1}
            query=""
          />
        </li>
      ))}
    </ul>
  );
}
