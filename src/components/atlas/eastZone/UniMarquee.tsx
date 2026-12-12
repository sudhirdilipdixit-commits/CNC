import type { EastZoneUniversity } from "./eastZoneLogic";

export default function UniMarquee({ universities }: { universities: EastZoneUniversity[] }) {
  const names = universities.slice(0, 16).map((u) => u.universityName);
  const track = [...names, ...names];

  return (
    <section className="unis" aria-labelledby="unis-h">
      <div className="wrap">
        <h2 id="unis-h">Universities ranked &amp; compared here</h2>
        <div className="marquee">
          <div className="marquee__track">
            {track.map((n, i) => (
              <span className="wordmark" key={`${n}-${i}`} aria-hidden={i >= names.length}>
                <i />
                {n}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
