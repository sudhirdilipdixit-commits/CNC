"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import "@/components/atlas/atlas-theme.css";

interface HeaderProps {
  onOpenLeadForm: () => void;
}

// Site-wide nav, in the density of the original Atlas homepage nav (6 items
// + CTA). About/Contact are reached via the footer and the CTA respectively.
const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/study-in-india", label: "Study in India" },
  { href: "/specializations-guide", label: "Specializations" },
  { href: "/ai-counsellor", label: "AI Counsellor" },
  { href: "/resources", label: "Resources" },
  { href: "/blog", label: "Blog" },
];

export default function Header({ onOpenLeadForm }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const openerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();
  // Next.js 16: statically prerendered pages + a Proxy file (middleware.ts)
  // can make usePathname()'s initial value not match the real browser URL,
  // most visibly on "/" (see node_modules/next/dist/docs usePathname's
  // "Avoid hydration mismatch with rewrites" note). Re-sync from an effect
  // so the active nav state reflects the actual client-side route.
  const [activePath, setActivePath] = useState("");
  useEffect(() => {
    setActivePath(pathname);
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? activePath === "/" : activePath.startsWith(href));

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

  // Drawer closes on route change (e.g. a link was clicked).
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="atlas-theme atlas-theme--header">
      <a href="#main" className="skip">Skip to main content</a>

      <header className="site-header">
        <div className="wrap">
          <a href="/" className="logo" aria-label="CollegeNCourses home">
            <Image src="/logo.webp" alt="CollegeNCourses" width={472} height={165} priority style={{ width: "auto" }} />
          </a>
          <nav className="nav" aria-label="Primary">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-actions">
            <button type="button" className="btn btn--primary btn--sm header-cta" onClick={onOpenLeadForm}>
              Get Free Counselling
            </button>
            <button
              ref={openerRef}
              className="menu-btn"
              type="button"
              aria-expanded={open}
              aria-controls="site-drawer"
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

      <div className="drawer" id="site-drawer" hidden={!open}>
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
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="drawer__foot">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => { setOpen(false); onOpenLeadForm(); }}
            >
              Get Free Counselling
            </button>
            <a className="drawer__call" href="tel:+917350460393">Call +91 7350 460 393</a>
          </div>
        </div>
      </div>
    </div>
  );
}
