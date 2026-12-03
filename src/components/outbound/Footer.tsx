import Link from "next/link";
import { Button } from "./ui";

const cols = [
  { title: "Product", links: ["Signals", "ICP scoring", "Personalization", "Campaigns", "Replies"] },
  { title: "Platform", links: ["Integrations", "Security", "API", "Changelog"] },
  { title: "Solutions", links: ["Founders", "Sales teams", "Agencies", "Lead generation"] },
  { title: "Resources", links: ["Guides", "Signal library", "Help center"] },
  { title: "Company", links: ["About", "Careers", "Contact"] },
  { title: "Legal", links: ["Privacy", "Terms", "Data processing"] },
];

export function Footer() {
  return (
    <footer className="rs-foot">
      <div className="rs-wrap">
        <div className="rs-foot__cta">
          <p>Stop guessing who to email.</p>
          <Button href="#start" variant="light">
            Start building your campaign
          </Button>
        </div>
        <div className="rs-foot__top">
          <div className="rs-foot__brand">
            <span className="rs-logo rs-logo--light">
              <svg viewBox="0 0 28 28" width="26" height="26" aria-hidden="true">
                <rect width="28" height="28" rx="8" fill="#fff" />
                <circle cx="10" cy="18" r="3" fill="#2BB8AE" />
                <path d="M10 9.5a8.5 8.5 0 0 1 8.5 8.5" stroke="#0F1E36" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              </svg>
              Reason
            </span>
            <p>AI outbound intelligence for teams that want better conversations, not just more emails.</p>
          </div>
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title} className="rs-foot__col">
              <p>{c.title}</p>
              <ul>
                {c.links.map((l) => (
                  // shortcut: concept site, no destination pages yet; swap in real routes when they exist
                  <li key={l}>
                    <a href="#">{l}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="rs-foot__bottom">
          <p>© 2026 Reason</p>
          <p>
            A concept product designed by <Link href="/">Hubroot</Link>.
          </p>
        </div>
      </div>
    </footer>
  );
}
