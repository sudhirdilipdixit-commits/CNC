import { MARQUEE_NAMES } from "./mbaMarketingData";

export default function UniMarquee() {
  const track = [...MARQUEE_NAMES, ...MARQUEE_NAMES];

  return (
    <section className="unis" aria-labelledby="unis-h">
      <div className="wrap">
        <h2 id="unis-h">Universities you can compare here</h2>
        <div className="marquee">
          <div className="marquee__track">
            {track.map((n, i) => (
              <span className="wordmark" key={`${n}-${i}`} aria-hidden={i >= MARQUEE_NAMES.length}>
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
