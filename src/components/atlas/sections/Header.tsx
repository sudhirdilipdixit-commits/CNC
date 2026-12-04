"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "../defaults";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const openerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    let ticking = false;
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      ticking = false;
    }
    function onScrollThrottled() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(onScroll);
    }
    onScroll();
    window.addEventListener("scroll", onScrollThrottled, { passive: true });
    window.addEventListener("resize", onScrollThrottled);
    return () => {
      window.removeEventListener("scroll", onScrollThrottled);
      window.removeEventListener("resize", onScrollThrottled);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <div className="wrap">
          <a href="/" className="logo" aria-label="CollegeNCourses home">
            <img src="/logo.webp" alt="CollegeNCourses" width={472} height={165} decoding="async" />
          </a>
          <nav className="nav" aria-label="Primary">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} aria-current={item.current ? "page" : undefined}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-actions">
            <a className="btn btn--primary btn--sm header-cta" href="/contact/#enquiry">Get Free Counselling</a>
            <button
              ref={openerRef}
              className="menu-btn"
              type="button"
              aria-expanded={open}
              aria-controls="atlas-drawer"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <svg className="ico"><use href="#i-menu" /></svg>
            </button>
          </div>
        </div>
        <div className="trip" aria-hidden="true">
          <i style={{ width: `${scrollProgress * 100}%` }} />
        </div>
      </header>

      <div className="drawer" id="atlas-drawer" hidden={!open}>
        <div className="drawer__backdrop" onClick={() => setOpen(false)} />
        <div className="drawer__panel" role="dialog" aria-modal="true" aria-label="Site menu">
          <div className="drawer__head">
            Menu
            <button type="button" className="menu-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
              <svg className="ico"><use href="#i-x" /></svg>
            </button>
          </div>
          <nav aria-label="Primary">
            <ul>
              {NAV_ITEMS.map((item, i) => (
                <li key={item.label}>
                  <a
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="drawer__foot">
            <a className="btn btn--primary" href="/contact/#enquiry" onClick={() => setOpen(false)}>Get Free Counselling</a>
            <a className="btn" href="#ai-counsellor" style={{ background: "var(--p-unsure)" }} onClick={() => setOpen(false)}>Try the AI Counsellor</a>
            <a className="drawer__call" href="tel:+917350460393">Call +91 7350 460 393</a>
          </div>
        </div>
      </div>
    </>
  );
}
