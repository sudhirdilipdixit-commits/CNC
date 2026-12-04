"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Draws the page-long yellow "route" line that threads through every
 * section's numbered stop marker, filling in as the visitor scrolls, and
 * reports overall page-scroll progress (0–1) for the header's top bar.
 *
 * Mirrors the original vanilla-JS implementation: it measures the real
 * `.stop` elements and `<section>` boundaries via DOM queries rather than
 * individual React refs, since this is pure read-only layout measurement
 * that changes whenever content (FAQ accordions, fonts, markers toggle)
 * reflows the page.
 */
export function useScrollRoute<T extends HTMLElement>(mainRef: React.RefObject<T | null>) {
  const trailRef = useRef<SVGPathElement>(null);
  const underRef = useRef<SVGPathElement>(null);
  const inkRef = useRef<SVGPathElement>(null);
  const routeSvgRef = useRef<SVGSVGElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let routeLen = 0;
    let routeTop = 0;
    let routeH = 1;

    function layout() {
      const main = mainRef.current;
      const svg = routeSvgRef.current;
      const trail = trailRef.current;
      const under = underRef.current;
      const ink = inkRef.current;
      if (!main || !svg || !trail || !under || !ink) return;

      const mr = main.getBoundingClientRect();
      const top = mr.top + window.scrollY;
      svg.setAttribute("width", String(mr.width));
      svg.setAttribute("height", String(main.scrollHeight));
      svg.style.height = `${main.scrollHeight}px`;

      const hero = main.querySelector(".hero");
      if (!hero) return;
      const heroRect = hero.getBoundingClientRect();

      const stops = Array.from(main.querySelectorAll<HTMLElement>(".stop"));
      const pts = stops.map((s) => {
        const r = s.getBoundingClientRect();
        return { x: r.left - mr.left + r.width / 2, y: r.top - mr.top + r.height / 2, section: s.closest("section") };
      });
      if (pts.length === 0) return;

      let d = `M${pts[0].x} ${heroRect.bottom - mr.top - 2}`;
      let prev = { x: pts[0].x, y: heroRect.bottom - mr.top - 2 };
      pts.forEach((p, i) => {
        if (i === 0) { d += ` L${p.x} ${p.y}`; prev = p; return; }
        const prevSection = pts[i - 1].section?.getBoundingClientRect();
        const turnY = (prevSection?.bottom ?? 0) - mr.top;
        const a = turnY - 70;
        const b = turnY + 40;
        if (Math.abs(p.x - prev.x) < 4) {
          d += ` L${p.x} ${p.y}`;
        } else {
          d += ` L${prev.x} ${a} C${prev.x} ${a + 70} ${p.x} ${b - 70} ${p.x} ${b} L${p.x} ${p.y}`;
        }
        prev = p;
      });

      [trail, under, ink].forEach((el) => el.setAttribute("d", d));
      routeLen = ink.getTotalLength();
      [under, ink].forEach((el) => { el.style.strokeDasharray = `${routeLen} ${routeLen}`; });
      routeTop = top;
      routeH = main.scrollHeight;
      onScroll();
    }

    function onScroll() {
      const main = mainRef.current;
      const under = underRef.current;
      const ink = inkRef.current;
      if (!main || !under || !ink) return;
      const hero = main.querySelector(".hero") as HTMLElement | null;
      const heroH = hero?.offsetHeight ?? 0;
      const y = window.scrollY + window.innerHeight * 0.62 - routeTop;
      let prog = Math.max(0, Math.min(1, (y - heroH) / (routeH - heroH - window.innerHeight * 0.2)));
      if (reduce) prog = 1;
      const off = routeLen * (1 - prog);
      under.style.strokeDashoffset = `${off}`;
      ink.style.strokeDashoffset = `${off}`;

      const page = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.max(0, Math.min(1, page)));

      const line = window.scrollY + window.innerHeight * 0.62;
      main.querySelectorAll<HTMLElement>(".stop").forEach((s) => {
        const r = s.getBoundingClientRect();
        s.classList.toggle("reached", r.top + window.scrollY < line);
      });
    }

    let ticking = false;
    function onScrollThrottled() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { onScroll(); ticking = false; });
    }

    let rt: ReturnType<typeof setTimeout>;
    function relayout() { clearTimeout(rt); rt = setTimeout(layout, 120); }

    window.addEventListener("scroll", onScrollThrottled, { passive: true });
    window.addEventListener("resize", relayout);

    const main = mainRef.current;
    let ro: ResizeObserver | undefined;
    let lastH = 0;
    if (main && "ResizeObserver" in window) {
      ro = new ResizeObserver(() => {
        const h = main.scrollHeight;
        if (h !== lastH) { lastH = h; relayout(); }
      });
      ro.observe(main);
    }

    if (document.fonts?.ready) document.fonts.ready.then(layout);
    window.addEventListener("load", layout);

    const detailsEls = Array.from(document.querySelectorAll("details"));
    const onToggle = () => setTimeout(layout, 30);
    detailsEls.forEach((d) => d.addEventListener("toggle", onToggle));

    // Initial layout (deferred one tick so refs/DOM are painted)
    const initial = setTimeout(layout, 0);

    return () => {
      window.removeEventListener("scroll", onScrollThrottled);
      window.removeEventListener("resize", relayout);
      window.removeEventListener("load", layout);
      ro?.disconnect();
      detailsEls.forEach((d) => d.removeEventListener("toggle", onToggle));
      clearTimeout(rt);
      clearTimeout(initial);
    };
  }, [mainRef]);

  return { trailRef, underRef, inkRef, routeSvgRef, scrollProgress };
}
