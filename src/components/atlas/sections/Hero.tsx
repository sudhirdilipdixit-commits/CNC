"use client";

import { useEffect, useRef, useState } from "react";
import type { HomepageAtlasData, PersonaKey } from "../types";
import { PERSONA_META, MAP_ROUTES } from "../defaults";

const PERSONA_ORDER: PersonaKey[] = ["pro", "unsure", "grad", "biz"];
const DRAW_SLOW = 4200;
const DRAW_FAST = 1800;
const DRAW_DELAY = 300;
const HOLD = 120;

export default function Hero({
  hero: heroData,
  paths: pathsData,
}: {
  hero: HomepageAtlasData["hero"];
  paths: HomepageAtlasData["paths"];
}) {
  const hero = heroData ?? {};
  const paths = pathsData ?? {};
  const cards = paths.cards?.length
    ? paths.cards
    : PERSONA_ORDER.map((personaKey) => ({ personaKey, title: "", body: "", linkLabel: "" }));

  const steps = hero.steps?.length ? hero.steps : ["Compare.", "Choose.", "Begin."];

  const [selected, setSelected] = useState<PersonaKey>("pro");
  const tourOnRef = useRef(true);
  const tourStepRef = useRef(false);
  const hoverRef = useRef(false);
  const visibleRef = useRef(false);
  const drawEndsAtRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mRouteRef = useRef<SVGPathElement>(null);
  const mHiRef = useRef<SVGPathElement>(null);
  const mGhostRef = useRef<SVGPathElement>(null);
  const pinRef = useRef<SVGGElement>(null);
  const atlasRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const reduceRef = useRef(false);

  useEffect(() => {
    reduceRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    tourOnRef.current = !reduceRef.current;
  }, []);

  function drawRoute(persona: PersonaKey, animate: boolean, ms: number) {
    const d = MAP_ROUTES[persona];
    const start = PERSONA_META[persona].mapStart;
    [mRouteRef.current, mHiRef.current, mGhostRef.current].forEach((el) => el?.setAttribute("d", d));
    if (pinRef.current) pinRef.current.style.transform = `translate(${start[0]}px, ${start[1]}px)`;
    [mRouteRef.current, mHiRef.current].forEach((el) => {
      if (!el) return;
      const len = el.getTotalLength();
      el.style.transition = "none";
      el.style.strokeDasharray = `${len}`;
      el.style.strokeDashoffset = animate && !reduceRef.current ? `${len}` : "0";
      if (animate && !reduceRef.current) {
        el.getBoundingClientRect();
        el.style.transition = `stroke-dashoffset ${ms}ms cubic-bezier(.4,0,.35,1) ${DRAW_DELAY}ms`;
        el.style.strokeDashoffset = "0";
      }
    });
    drawEndsAtRef.current = performance.now() + (animate && !reduceRef.current ? ms + DRAW_DELAY : 0);
  }

  function select(persona: PersonaKey, viaTour: boolean) {
    setSelected(persona);
    drawRoute(persona, true, viaTour ? DRAW_SLOW : DRAW_FAST);
  }

  // Initial draw on mount
  useEffect(() => {
    drawRoute("pro", true, DRAW_SLOW);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto tour
  useEffect(() => {
    function shouldRun() {
      return tourOnRef.current && !hoverRef.current && visibleRef.current && !document.hidden;
    }
    function advance() {
      tourStepRef.current = true;
      const idx = PERSONA_ORDER.indexOf(selected);
      const next = PERSONA_ORDER[(idx + 1) % PERSONA_ORDER.length];
      select(next, true);
      tourStepRef.current = false;
      schedule();
    }
    function schedule() {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (!shouldRun()) return;
      const wait = Math.max(0, drawEndsAtRef.current - performance.now()) + HOLD;
      timerRef.current = setTimeout(advance, wait);
    }
    schedule();

    const atlasEl = atlasRef.current;
    const mapEl = mapRef.current;
    const onEnter = (e: PointerEvent) => { if (e.pointerType === "mouse") { hoverRef.current = true; schedule(); } };
    const onLeave = (e: PointerEvent) => { if (e.pointerType === "mouse") { hoverRef.current = false; schedule(); } };
    const onFocusIn = () => { hoverRef.current = true; schedule(); };
    const onFocusOut = () => { hoverRef.current = false; schedule(); };
    const onVis = () => schedule();
    atlasEl?.addEventListener("pointerenter", onEnter);
    atlasEl?.addEventListener("pointerleave", onLeave);
    atlasEl?.addEventListener("focusin", onFocusIn);
    atlasEl?.addEventListener("focusout", onFocusOut);
    document.addEventListener("visibilitychange", onVis);

    let io: IntersectionObserver | undefined;
    if (mapEl && "IntersectionObserver" in window) {
      io = new IntersectionObserver((entries) => { visibleRef.current = entries[0].isIntersecting; schedule(); }, { threshold: 0.4 });
      io.observe(mapEl);
    } else {
      visibleRef.current = true;
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      atlasEl?.removeEventListener("pointerenter", onEnter);
      atlasEl?.removeEventListener("pointerleave", onLeave);
      atlasEl?.removeEventListener("focusin", onFocusIn);
      atlasEl?.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("visibilitychange", onVis);
      io?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  function handlePick(persona: PersonaKey) {
    if (tourOnRef.current && !tourStepRef.current) tourOnRef.current = false;
    select(persona, false);
  }

  function handleKeyNav(e: React.KeyboardEvent, idx: number) {
    let j: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (idx + 1) % PERSONA_ORDER.length;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (idx - 1 + PERSONA_ORDER.length) % PERSONA_ORDER.length;
    if (j === null) return;
    e.preventDefault();
    if (tourOnRef.current) tourOnRef.current = false;
    handlePick(PERSONA_ORDER[j]);
    (document.querySelector(`.start[data-k="${PERSONA_ORDER[j]}"]`) as HTMLElement | null)?.focus();
  }

  const current = cards.find((c) => c.personaKey === selected) ?? cards[0];
  const meta = PERSONA_META[selected];

  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <div className="wrap">
        <div>
          <p className="chip hero__tag"><i aria-hidden="true" />{hero.eyebrow}</p>
          <h1 id="hero-heading">
            {steps.map((s, i) => (
              <span className="step" key={i}><b>{s}</b><span className="n" aria-hidden="true">{i + 1}</span></span>
            ))}
          </h1>
          <p className="hero__sub">{hero.subheadline}</p>
          <div className="hero__ctas">
            <a className="btn btn--primary" href="/contact/#enquiry">{hero.primaryCtaLabel} <svg className="ico"><use href="#i-arrow" /></svg></a>
            <a className="btn" href="#ai-counsellor">{hero.secondaryCtaLabel}</a>
          </div>
          {hero.whatsappText && (
            <p className="wa-line">
              <svg className="ico"><use href="#i-wa" /></svg>
              {hero.whatsappText.replace(/Message a counsellor$/, "")}
              <a href="https://wa.me/917350460393" target="_blank" rel="noopener">Message a counsellor</a>
            </p>
          )}
          <ul className="trust" aria-label="Trust indicators">
            {hero.rating?.value != null && (
              <li>
                <span className="stars" aria-hidden="true">
                  {Array.from({ length: hero.rating.outOf ?? 5 }).map((_, i) => (
                    <svg key={i} fill="#f4c542" stroke="#142b4a" strokeWidth={1.5}><use href="#i-star" /></svg>
                  ))}
                </span>
                {hero.rating.value} / {hero.rating.outOf ?? 5}
                {hero.rating.needsVerification && <span className="flag" title="Rating source and review count needed.">Verify</span>}
              </li>
            )}
            {hero.stats?.map((s, i) => (
              <li key={i}>{s.text} {s.needsVerification && <span className="flag" title="Needs evidence.">Verify</span>}</li>
            ))}
          </ul>
        </div>

        <div className="atlas" id="paths" ref={atlasRef}>
          <h2 className="atlas__title" id="paths-heading">{paths.heading}</h2>
          <p className="atlas__sub">{paths.subheading}</p>
          <div className="map hit-static" ref={mapRef}>
            <svg viewBox="0 0 640 500" className="map__svg" aria-hidden="true" focusable="false">
              <rect width="640" height="500" fill="#fffdf6" />
              <g stroke="#142b4a" strokeOpacity=".06" strokeWidth={1}>
                {[40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440, 480, 520, 560, 600].map((x) => (
                  <line key={`v${x}`} x1={x} y1={0} x2={x} y2={500} />
                ))}
                {[40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440, 480, 520, 560, 600].map((y) => (
                  <line key={`h${y}`} x1={0} y1={y} x2={640} y2={y} />
                ))}
              </g>
              <path id="atlas-map-route-ghost" ref={mGhostRef} fill="none" stroke="#142b4a" strokeOpacity=".35" strokeWidth={2.5} strokeDasharray="2 9" strokeLinecap="round" />
              <path id="atlas-map-route" ref={mRouteRef} fill="none" stroke="#142b4a" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
              <path id="atlas-map-route-hi" ref={mHiRef} fill="none" stroke="#f4c542" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
              {(Object.keys(PERSONA_META) as PersonaKey[]).map((k) => (
                <circle key={k} cx={PERSONA_META[k].mapStart[0]} cy={PERSONA_META[k].mapStart[1]} r={7} fill="#fff" stroke="#142b4a" strokeWidth={2.5} />
              ))}
              <g className="wp"><circle cx={232} cy={196} r={15} fill="#fff" stroke="#142b4a" strokeWidth={2.5} /><text x={232} y={201} textAnchor="middle" className="wp-n">1</text><text x={254} y={202} textAnchor="start" className="wp-l">Compare</text></g>
              <g className="wp"><circle cx={402} cy={300} r={15} fill="#fff" stroke="#142b4a" strokeWidth={2.5} /><text x={402} y={305} textAnchor="middle" className="wp-n">2</text><text x={380} y={306} textAnchor="end" className="wp-l">Choose</text></g>
              <g className="map-flag"><line x1={548} y1={414} x2={548} y2={362} stroke="#142b4a" strokeWidth={3} strokeLinecap="round" /><path d="M548 362 h38 l-9 11 l9 11 h-38Z" fill="#f4c542" stroke="#142b4a" strokeWidth={2.5} strokeLinejoin="round" /><circle cx={548} cy={414} r={6} fill="#142b4a" /><text x={534} y={442} textAnchor="middle" className="wp-l">Begin</text></g>
              <g id="atlas-pin" ref={pinRef} style={{ transform: "translate(84px, 62px)" }}>
                <g className="pin__bob">
                  <path d="M0 0 C-14 -16 -16 -24 -16 -32 a16 16 0 1 1 32 0 c0 8 -2 16 -16 32Z" fill="#142b4a" />
                  <circle cx={0} cy={-32} r={6.5} fill="#f4c542" />
                </g>
              </g>
              <g className="rose" transform="translate(600 268)"><circle r={26} fill="#fff" stroke="#142b4a" strokeWidth={2} /><path d="M0 -21 5 0h-10Z" fill="#142b4a" /><path d="M0 21 -5 0h10Z" fill="#fff" stroke="#142b4a" strokeWidth={1.5} /><text y={-30} textAnchor="middle" className="wp-n">N</text></g>
            </svg>
            <div className="starts" role="radiogroup" aria-labelledby="paths-heading">
              {cards.map((card, i) => {
                const k = card.personaKey;
                const m = PERSONA_META[k];
                return (
                  <button
                    key={k}
                    type="button"
                    className="start"
                    role="radio"
                    aria-checked={selected === k}
                    tabIndex={selected === k ? 0 : -1}
                    data-k={k}
                    style={{ "--c": m.color } as React.CSSProperties}
                    onClick={() => handlePick(k)}
                    onKeyDown={(e) => handleKeyNav(e, i)}
                  >
                    <span className="dot"><svg className="ico"><use href={`#${m.icon}`} /></svg></span>
                    {card.title}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="verdict" aria-live="polite" style={{ "--c": meta.color } as React.CSSProperties}>
            <div>
              <h3>{current?.title}</h3>
              <p>{current?.body}</p>
            </div>
            <a className="btn btn--primary btn--sm" href={meta.href}>
              {current?.linkLabel} <svg className="ico"><use href="#i-arrow" /></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
