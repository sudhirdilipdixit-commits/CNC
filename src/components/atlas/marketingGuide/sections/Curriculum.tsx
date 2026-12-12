import { AI_NOTE_SCHOOLS, SEMESTERS } from "../marketingGuideData";

export default function Curriculum({ stopNumber }: { stopNumber: number }) {
  return (
    <section className="section curriculum" id="curriculum" aria-labelledby="cur-heading">
      <div className="wrap">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="section-head">
          <h2 id="cur-heading">Four semesters, 24 core subjects.</h2>
          <p>A typical two-year Online or Distance programme. Executive programmes compress the same ground into 12–18 months.</p>
        </div>
        <ol className="sems">
          {SEMESTERS.map((sem, i) => (
            <li key={sem.title} className={`card sem${sem.isNew ? " sem--new" : ""}`}>
              <div className="sem__top" style={{ "--c": sem.color } as React.CSSProperties}>
                <small>Semester {i + 1}</small>
                <h3>{sem.title}{sem.isNew && <span className="newtag">New 2026–27</span>}</h3>
              </div>
              <ul>
                {sem.items.map((item, j) => (
                  <li key={item} className={sem.isNew && j < (sem.newItemCount ?? 0) ? "new" : undefined}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="ai-note">
          <b>AI for Marketers is already on the syllabus at</b>{" "}
          {AI_NOTE_SCHOOLS.map((s) => <span key={s} className="chip">{s}</span>)}{" "}
          <span className="flag" title="Confirm module names in each university's 2026–27 syllabus.">Verify</span>
        </p>
      </div>
    </section>
  );
}
