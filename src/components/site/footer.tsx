import Link from "next/link";
import { DASHBOARD_URL } from "@/lib/links";
import { FinlioMark } from "./logo";
import { StoreButtons } from "./store-buttons";
import { XIcon } from "./x-icon";

const COLUMNS = [
  {
    title: "Products",
    links: [
      ...(DASHBOARD_URL ? [{ label: "Dashboard", href: DASHBOARD_URL, badge: "New" }] : []),
      { label: "Pricing", href: "/pricing" },
      { label: "Family+", href: "/pricing", badge: "New" },
      { label: "MCP", href: "/mcp", badge: "New" },
      { label: "Changelog", href: "/changelog" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/" },
      { label: "Explore", href: "/" },
      { label: "Categories", href: "/" },
      { label: "Glossary", href: "/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Contact us", href: "/" },
      { label: "Join Finlio", href: "/join" },
      { label: "Help center", href: "/" },
      { label: "Trust center", href: "/" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="footer mk-footer">
      <div className="mk-band">
        <div className="mk-footer-grid">
          <div className="mk-footer-brand">
            <Link href="/" aria-label="Finlio home">
              <FinlioMark size={64} />
              Finlio
            </Link>
            <StoreButtons />
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>
                      {link.label}
                      {link.badge ? <span className="mk-badge">{link.badge}</span> : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mk-footer-base">
          <span>© Finlio 2026.</span>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/refunds">Refunds</Link>
            <Link href="/terms#copyright">Copyright</Link>
          </nav>
          <div className="mk-socials">
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="Finlio on YouTube">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
              </svg>
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="Finlio on X">
              <XIcon />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="Finlio on LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
