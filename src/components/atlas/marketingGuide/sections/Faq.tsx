import { ABOUT_GUIDE, FAQ_ITEMS } from "../marketingGuideData";

export default function Faq({ stopNumber }: { stopNumber: number }) {
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-heading">
      <div className="wrap grid">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="side-note">
          <h2 id="faq-heading">Questions we hear every week.</h2>
          <p>Still unsure? <a href="/contact/#enquiry">Ask a counsellor</a> or try the <a href="/ai-counsellor/">AI Counsellor</a> for a free three-programme shortlist.</p>
          <div className="card about calm">
            <h3><svg className="ico"><use href="#i-badge" /></svg>About this guide</h3>
            <dl>
              {ABOUT_GUIDE.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value} {item.needsVerification && <span className="flag" title={item.verifyTitle}>Name needed</span>}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="qa">
          {FAQ_ITEMS.map((item) => (
            <details key={item.q}>
              <summary>
                <h3>{item.q}</h3>
                <span className="plus" aria-hidden="true"><svg className="ico" style={{ width: ".9rem", height: ".9rem" }}><use href="#i-plus" /></svg></span>
              </summary>
              <div className="ans">
                <p dangerouslySetInnerHTML={{ __html: item.html }} />
                {item.needsVerification && <p><span className="flag" title={item.verifyTitle}>Verify</span></p>}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
