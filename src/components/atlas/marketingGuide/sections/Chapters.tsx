"use client";

import { useEffect, useRef, useState } from "react";
import { CHAPTERS } from "../marketingGuideData";

export default function Chapters() {
  const olRef = useRef<HTMLOListElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const prevActive = useRef(-1);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sections = CHAPTERS.map((c) => document.querySelector<HTMLElement>(c.href));

    function spy() {
      const line = window.innerHeight * 0.35;
      let cur = -1;
      sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < line) cur = i; });
      setActive(cur);
      if (cur !== prevActive.current) {
        prevActive.current = cur;
        const a = linkRefs.current[cur];
        const ol = olRef.current;
        if (a && ol) {
          const left = a.offsetLeft - ol.offsetLeft - 16;
          ol.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
        }
      }
    }

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { spy(); ticking = false; });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    spy();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="chapters" aria-label="Guide chapters">
      <div className="wrap">
        <span className="chapters__label">Chapters</span>
        <ol ref={olRef}>
          {CHAPTERS.map((c, i) => (
            <li key={c.href}>
              <a
                href={c.href}
                ref={(el) => { linkRefs.current[i] = el; }}
                aria-current={active === i ? "true" : undefined}
              >
                <span>{i + 1}</span>{c.label}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
