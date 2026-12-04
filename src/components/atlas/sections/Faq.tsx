import type { HomepageAtlasData } from "../types";
import { DEFAULT_FAQS } from "../defaults";

export default function Faq({ data, stopNumber }: { data: HomepageAtlasData["faq"]; stopNumber: number }) {
  const f = data ?? {};
  const items = f.items?.length ? f.items : DEFAULT_FAQS.map((x, i) => ({ _id: `default-${i}`, ...x }));
  const usingDefaults = !f.items?.length;

  return (
    <section className="section faq" id="faq" aria-labelledby="faq-heading">
      <div className="wrap grid">
        <span className="stop right" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="side-note">
          <div className="section-head"><h2 id="faq-heading">{f.heading}</h2></div>
          <p>{f.introText}</p>
        </div>
        <div className="qa">
          {items.map((item) => (
            <details name="atlas-faq" key={item._id}>
              <summary>
                <h3>{item.question}</h3>
                <span className="plus" aria-hidden="true"><svg className="ico" style={{ width: "1rem", height: "1rem", strokeWidth: 3 }}><use href="#i-plus" /></svg></span>
              </summary>
              <div className="ans">
                <p>{item.answer}</p>
                {usingDefaults && <span className="flag" title="Default placeholder FAQ — pick real ones from the FAQ library in Sanity.">Fact-check pending</span>}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
