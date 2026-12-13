import Link from "next/link";

export interface Crumb {
  label: string;
  href?: string;
}

export interface SubHeroProps {
  crumbs: Crumb[];
  eyebrow?: string;
  eyebrowIcon?: string;
  title: string;
  lead?: string;
  wide?: boolean;
  children?: React.ReactNode;
}

export default function SubHero({ crumbs, eyebrow, eyebrowIcon, title, lead, wide, children }: SubHeroProps) {
  return (
    <section className={`sub-hero${wide ? " sub-hero--wide" : ""}`} aria-labelledby="sub-hero-title">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          {crumbs.map((c, i) => (
            <span key={c.label} style={{ display: "contents" }}>
              {i > 0 && <span aria-hidden="true">/</span>}
              {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
        {eyebrow && (
          <p className="eyebrow">
            {eyebrowIcon && (
              <i>
                <svg className="ico"><use href={`#${eyebrowIcon}`} /></svg>
              </i>
            )}
            {eyebrow}
          </p>
        )}
        <h1 id="sub-hero-title">{title}</h1>
        {lead && <p className="bl-lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
