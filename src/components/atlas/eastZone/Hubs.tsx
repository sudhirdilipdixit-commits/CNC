import { BIGSTATS, CITIES, HUB_CITY_IDS } from "./eastZoneData";

export default function Hubs() {
  return (
    <section className="section hubs-sec" aria-labelledby="hubs-h">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">
            <i />
            Where it takes you
          </span>
          <h2 id="hubs-h">An MBA that works where you already work.</h2>
          <p>
            The East&apos;s biggest employers promote people with management qualifications. A distance MBA lets you
            get one without a career break.
          </p>
        </div>
        <ul className="hubs">
          {HUB_CITY_IDS.map((id) => {
            const c = CITIES[id];
            return (
              <li className="card hub" key={id}>
                <b>
                  <i />
                  {c.n}
                </b>
                <p>{c.sector}</p>
                <small>Roles an MBA opens</small>
                <ul>
                  {c.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        <div className="bigstats">
          {BIGSTATS.map((s, i) => (
            <div className="bigstat" key={i}>
              {s.rs && <span className="rs">{s.rs}</span>}
              <b>{s.value}</b>
              {s.body}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
