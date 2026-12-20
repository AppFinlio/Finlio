"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FinlioMark } from "./logo";
import { XIcon } from "./x-icon";

const LINKS = [
  { href: "/#features", label: "Features" },
  { href: "/mcp", label: "MCP" },
  { href: "/#stories", label: "Customers" },
  { href: "/pricing", label: "Pricing" },
];

export function Nav() {
  const pathname = usePathname();
  // The page the menu was opened on: going to another page closes it, with no effect needed.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [scrolled, setScrolled] = useState(false);
  const home = pathname === "/";
  const showJoin = !home || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="nav">
      <div className="band nav-row">
      <div className="nav-side">
        <Link href="/" className="nav-logo" aria-label="Finlio home">
          <FinlioMark size={42} />
        </Link>
        <nav className="nav-links" aria-label="Primary">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="nav-side nav-side--end">
        <a className="nav-icon" href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="Finlio on YouTube">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
          </svg>
        </a>
        <a className="nav-icon" href="https://x.com" target="_blank" rel="noreferrer" aria-label="Finlio on X">
          <XIcon />
        </a>
        <span className="nav-rule" aria-hidden />
        <Link href="/login" className="nav-login">
          Log in
        </Link>
        <div className={`nav-join-slot ${showJoin ? "is-on" : ""}`}>
          <div>
            <Link href="/signup" className="btn btn-dark nav-join">
              Join for free
            </Link>
          </div>
        </div>
        <button
          type="button"
          className="nav-menu-btn"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
            {open ? (
              <path d="M6 6L16 16M16 6L6 16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            ) : (
              <path d="M4 7.5H18M4 14.5H18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>
      </div>
      {open ? (
        <div id="mobile-nav" className="nav-drawer">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <Link href="/login">Log in</Link>
          <Link href="/signup">Join for free</Link>
        </div>
      ) : null}
    </header>
  );
}
