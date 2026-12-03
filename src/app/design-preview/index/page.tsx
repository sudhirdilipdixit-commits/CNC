import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design preview: Atlas theme",
  robots: { index: false, follow: false },
};

const PAGES = [
  { href: "/design-preview/home.html", label: "Home (The Compass / Atlas)" },
];

export default function DesignPreviewIndexPage() {
  return (
    <div style={{ maxWidth: 480, margin: "80px auto", padding: "0 24px", fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ fontSize: 22, marginBottom: 16 }}>Atlas-theme prototype pages</h1>
      <p style={{ fontSize: 13, color: "#666", marginBottom: 20 }}>Internal preview index, not linked from the live site.</p>
      <ul style={{ display: "flex", flexDirection: "column", gap: 10, padding: 0, listStyle: "none" }}>
        {PAGES.map((p) => (
          <li key={p.href}>
            <a href={p.href} style={{ color: "#2438F5", fontWeight: 600, textDecoration: "underline" }}>
              {p.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
