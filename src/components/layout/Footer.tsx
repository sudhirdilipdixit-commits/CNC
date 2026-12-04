import Image from "next/image";
import CookiePreferencesLink from "@/components/cookie-consent/CookiePreferencesLink";

const COLUMNS = [
  {
    id: "f1",
    title: "Programmes",
    links: [
      { href: "/online-mba", label: "Online MBA" },
      { href: "/distance-mba", label: "Distance MBA" },
      { href: "/executive-mba", label: "Executive MBA" },
      { href: "/regular-mba", label: "Regular MBA" },
      { href: "/study-in-india", label: "Study in India" },
    ],
  },
  {
    id: "f2",
    title: "Specializations",
    links: [
      { href: "/specializations-guide/marketing", label: "Marketing" },
      { href: "/specializations-guide/finance", label: "Finance" },
      { href: "/specializations-guide/hr", label: "Human Resources" },
      { href: "/specializations-guide/operations", label: "Operations" },
      { href: "/specializations-guide/it-systems", label: "IT Systems" },
      { href: "/specializations-guide/business-analytics", label: "Business Analytics" },
      { href: "/specializations-guide/banking-finance", label: "Banking & Finance" },
      { href: "/specializations-guide", label: "View all" },
    ],
  },
  {
    id: "f3",
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/ai-counsellor", label: "AI Counsellor" },
      { href: "/resources", label: "Resources" },
      { href: "/blog", label: "Blog" },
      { href: "/contact-us", label: "Contact" },
    ],
  },
  {
    id: "f4",
    title: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms-conditions", label: "Terms & Conditions" },
      { href: "/cookie-policy", label: "Cookie Policy" },
      { href: "/grievances", label: "Grievances" },
    ],
  },
];

export default function Footer() {
  return (
    <div className="atlas-theme">
      <footer className="site-footer on-navy">
        <div className="wrap top">
          <div>
            <a href="/" className="logo" aria-label="CollegeNCourses home">
              <Image src="/logo.webp" alt="CollegeNCourses" width={472} height={165} style={{ height: "3rem", width: "auto" }} />
            </a>
            <address className="contact">
              <a href="tel:+917350460393"><svg className="ico"><use href="#i-phone" /></svg>+91 7350 460 393</a>
              <a href="mailto:info@collegencourses.com"><svg className="ico"><use href="#i-mail" /></svg>info@collegencourses.com</a>
              <p><svg className="ico"><use href="#i-pin" /></svg><span>DNYANAL EDUCON PRIVATE LIMITED, Pune, Maharashtra, India</span></p>
            </address>
            <div className="social">
              <a href="https://www.facebook.com/CollegeNCourses/" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><svg className="ico"><use href="#i-facebook" /></svg></a>
              <a href="https://www.instagram.com/collegencourses/" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><svg className="ico"><use href="#i-instagram" /></svg></a>
              <a href="https://www.linkedin.com/company/college-n-courses/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><svg className="ico"><use href="#i-linkedin" /></svg></a>
            </div>
          </div>
          <div className="cols">
            {COLUMNS.map((col) => (
              <nav aria-labelledby={col.id} key={col.id}>
                <h2 id={col.id}>{col.title}</h2>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}><a href={l.href}>{l.label}</a></li>
                  ))}
                  {col.id === "f4" && <li><CookiePreferencesLink /></li>}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mark"><div className="wrap"><p>Compare. Choose. Begin.</p></div></div>
        <div className="wrap legal">
          <p>&copy; 2026 DNYANAL EDUCON PRIVATE LIMITED. All Rights Reserved.</p>
          <p>All university and institute logos are trademarks of their respective owners.</p>
        </div>
      </footer>
    </div>
  );
}
