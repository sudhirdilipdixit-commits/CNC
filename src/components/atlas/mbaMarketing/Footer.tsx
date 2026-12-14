import Image from "next/image";
import Link from "next/link";
import { PHONE_DISPLAY, PHONE_TEL } from "./mbaMarketingData";

export default function Footer() {
  return (
    <footer className="mba-footer on-navy">
      <div className="wrap top">
        <a href="#top" className="logo" aria-label="CollegeNCourses">
          <Image src="/logo.webp" alt="CollegeNCourses" width={472} height={165} style={{ width: "auto" }} />
        </a>
        <address>
          <span>DNYANAL EDUCON PRIVATE LIMITED, Pune, Maharashtra</span>
          <span>
            <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> &middot; <a href="mailto:info@collegencourses.com">info@collegencourses.com</a>
          </span>
        </address>
        <nav className="links" aria-label="Legal">
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms-conditions">Terms</Link>
        </nav>
      </div>
      <div className="wrap mba-legal">
        <p>&copy; 2026 DNYANAL EDUCON PRIVATE LIMITED.</p>
        <p>
          Information is indicative. Check fees, approvals and eligibility on official university websites.
          University names and logos are trademarks of their respective owners. CollegeNCourses is an independent
          counselling service and is not a university.
        </p>
      </div>
    </footer>
  );
}
