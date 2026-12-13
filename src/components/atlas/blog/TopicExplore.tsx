import type { Topic } from "./blogLogic";

export interface TopicExploreProps {
  topics: Topic[];
  onTopicSelect: (key: string) => void;
}

export default function TopicExplore({ topics, onTopicSelect }: TopicExploreProps) {
  if (!topics.length) return null;

  return (
    <section className="explore" aria-labelledby="explore-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="explore-title">Browse by topic</h2>
          <p>Every guide on the blog sits under one of these topics.</p>
        </div>
        <ul className="explore__grid">
          {topics.map((t) => (
            <li key={t.key}>
              <button
                type="button"
                className="tcard hit"
                style={{ ["--c" as string]: t.color }}
                onClick={() => onTopicSelect(t.key)}
              >
                <span className="icon-tile">
                  <svg className="ico"><use href={`#${t.icon}`} /></svg>
                </span>
                <h3>{t.name}</h3>
                <p>{t.blurb}</p>
                <span className="go">
                  See articles <svg className="ico"><use href="#i-arrow" /></svg>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
