import type { ReactNode } from "react";
import { STORE_LINKS } from "@/lib/store-links";

function AppleLogo() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

function PlayLogo() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden>
      <path fill="#00a0ff" d="M3.6 1.7C3.2 1.9 3 2.4 3 2.9v18.2c0 .5.2 1 .6 1.2L13.7 12Z" />
      <path fill="#00d95f" d="M3.6 1.7c.4-.2.9-.2 1.4.1l12 6.9L13.7 12Z" />
      <path fill="#ff3a44" d="M3.6 22.3c.4.2.9.2 1.4-.1l12-6.9L13.7 12Z" />
      <path fill="#ffd500" d="m17 8.7 3.9 2.2c.8.5.8 1.7 0 2.2L17 15.3 13.7 12Z" />
    </svg>
  );
}

function StoreButton({ href, store, lead, logo }: { href: string | null; store: string; lead: string; logo: ReactNode }) {
  const inside = (
    <>
      {logo}
      <span>
        <small>{href ? lead : "Coming soon to"}</small> {store}
      </span>
    </>
  );
  return href ? (
    <a className="store-btn" href={href} target="_blank" rel="noreferrer">{inside}</a>
  ) : (
    <span className="store-btn is-soon">{inside}</span>
  );
}

export function StoreButtons() {
  return (
    <div className="store-btns">
      <StoreButton href={STORE_LINKS.ios} store="App Store" lead="Download on the" logo={<AppleLogo />} />
      <StoreButton href={STORE_LINKS.android} store="Google Play" lead="Get it on" logo={<PlayLogo />} />
    </div>
  );
}
