const COLUMNS = [
  {
    id: "f1",
    title: "Programmes",
    links: [
      { href: "/programs/?category=online-mba", label: "Online MBA" },
      { href: "/programs/?category=distance-mba", label: "Distance MBA" },
      { href: "/programs/?category=executive-mba", label: "Executive MBA" },
      { href: "/programs/?category=design", label: "Design" },
    ],
  },
  {
    id: "f2",
    title: "Specializations",
    links: [
      { href: "/specializations-guide/marketing/", label: "Marketing" },
      { href: "/specializations-guide/finance/", label: "Finance" },
      { href: "/specializations-guide/hr/", label: "Human Resources" },
      { href: "/specializations-guide/operations/", label: "Operations" },
      { href: "/specializations-guide/it/", label: "IT" },
      { href: "/specializations-guide/healthcare/", label: "Healthcare" },
      { href: "/specializations-guide/banking/", label: "Banking" },
      { href: "/specializations-guide/executive/", label: "Executive" },
    ],
  },
  {
    id: "f3",
    title: "Company",
    links: [
      { href: "/about/", label: "About" },
      { href: "/contact/#enquiry", label: "Counselling" },
      { href: "#ai-counsellor", label: "AI Counsellor" },
      { href: "/resources/", label: "Resources" },
      { href: "#blog", label: "Blog" },
      { href: "/contact/", label: "Contact" },
    ],
  },
  {
    id: "f4",
    title: "Legal",
    links: [
      { href: "/privacy-policy/", label: "Privacy Policy" },
      { href: "/terms-and-conditions/", label: "Terms & Conditions" },
      { href: "/cookie-policy/", label: "Cookie Policy" },
      { href: "/grievances/", label: "Grievances" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer on-navy">
      <div className="wrap top">
        <div>
          <a href="/" className="logo" aria-label="CollegeNCourses home">
            <img src="/logo.webp" alt="CollegeNCourses" width={472} height={165} decoding="async" />
          </a>
          <address className="contact">
            <a href="tel:+917350460393"><svg className="ico"><use href="#i-phone" /></svg>+91 7350 460 393</a>
            <a href="mailto:info@collegencourses.com"><svg className="ico"><use href="#i-mail" /></svg>info@collegencourses.com</a>
            <p><svg className="ico"><use href="#i-pin" /></svg><span>Dnyanal Educon Private Limited, Pune <span className="flag" title="Registered address lines are blank in the source.">Full address needed</span></span></p>
          </address>
          <div className="social">
            <a href="https://www.facebook.com/CollegeNCourses/" target="_blank" rel="noopener">Facebook</a>
            <a href="https://www.instagram.com/collegencourses/" target="_blank" rel="noopener">Instagram</a>
            <a href="https://www.linkedin.com/company/college-n-courses/" target="_blank" rel="noopener">LinkedIn</a>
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
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="mark"><div className="wrap"><p>Compare. Choose. Begin.</p></div></div>
      <div className="wrap legal">
        <p>© 2026 DNYANAL EDUCON PRIVATE LIMITED.</p>
        <p>All university and institute logos are trademarks of their respective owners.</p>
      </div>
    </footer>
  );
}
