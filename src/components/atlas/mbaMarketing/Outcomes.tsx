"use client";

import { useEffect, useRef, useState } from "react";
import { ROLES, SALARY_BARS, SEMESTERS } from "./mbaMarketingData";

export default function Outcomes() {
  const [on, setOn] = useState(false);
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setOn(true);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="section outcomes" aria-labelledby="out-h">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">
            <i />
            What it leads to
          </span>
          <h2 id="out-h">What a Marketing MBA can do for your career.</h2>
          <p>Pay grows mostly with experience. The degree helps you reach the roles where that growth happens.</p>
        </div>
        <div className="out-grid">
          <div className="card out-card">
            <h3>Median salary by experience</h3>
            <ul className="mba-sal" ref={ref}>
              {SALARY_BARS.map((row) => (
                <li key={row.yrs}>
                  <span className="yrs">{row.yrs}</span>
                  <span className="bar">
                    <i style={{ width: on ? `${row.pct}%` : 0 }} />
                  </span>
                  <b>{row.amount}</b>
                </li>
              ))}
            </ul>
            <p className="src">
              Source: CollegeNCourses counsellor tracking, AmbitionBox, Naukri JobSpeak, LinkedIn Salary India, 2025.
              Location, employer and role can move these by 30&ndash;60%.
            </p>
          </div>
          <div className="card out-card">
            <h3>Roles graduates move into</h3>
            <ul className="mba-roles">
              {ROLES.map((role) => (
                <li className="mba-role" key={role.title} style={{ "--c": role.colorVar } as React.CSSProperties}>
                  <span className="ri">
                    <svg className="ico">
                      <use href={`#${role.icon}`} />
                    </svg>
                  </span>
                  <span>
                    <b>{role.title}</b>
                    <span>{role.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card out-card out-card--wide">
            <h3>What you&apos;ll study over four semesters</h3>
            <ul className="mba-sems">
              {SEMESTERS.map((sem) => (
                <li className="mba-sem" key={sem.label}>
                  <small>{sem.label}</small>
                  <b>{sem.title}</b>
                  <p>{sem.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
