import type { ProgramsPageData } from "../../programsTypes";
import { DEFAULT_PROGRAMS_PAGE } from "../../programsDefaults";

export default function Faq({
  data,
  stopNumber,
}: {
  data: ProgramsPageData["faq"];
  stopNumber: number;
}) {
  const f = data ?? {};
  const defaults = DEFAULT_PROGRAMS_PAGE.faq!;
  const heading = f.heading || defaults.heading;
  const items = f.items?.length ? f.items : defaults.items!;
  const usingDefaults = !f.items?.length;

  return (
    <section className="section faq" id="faq" aria-labelledby="faq-heading">
      <div className="wrap grid">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="side-note">
          <div className="section-head"><h2 id="faq-heading">{heading}</h2></div>
          <p>Something else on your mind? <a href="/contact/#enquiry">Ask a counsellor</a> or call <a href="tel:+917350460393">+91 7350 460 393</a>.</p>
        </div>
        <div className="qa">
          {items.map((item) => (
            <details name="programs-faq" key={item._id}>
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
