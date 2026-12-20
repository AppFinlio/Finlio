"use client";

import { useSyncExternalStore } from "react";

const KEY = "finlio-cookie";

/** Whether this device has yet to choose. False on the server, and where the browser blocks storage. */
function unchosen() {
  try {
    return window.localStorage.getItem(KEY) == null;
  } catch {
    return false;
  }
}

/** Told when the choice is made here, or in another tab. */
function subscribe(onChange: () => void) {
  window.addEventListener(KEY, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(KEY, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function CookieBar() {
  const visible = useSyncExternalStore(subscribe, unchosen, () => false);

  const choose = (value: "accept" | "deny") => {
    try {
      window.localStorage.setItem(KEY, value);
    } catch {}
    window.dispatchEvent(new Event(KEY));
  };

  if (!visible) return null;

  return (
    <div className="cookie" role="dialog" aria-label="Cookies">
      <span>We use cookies. This choice stays on this device.</span>
      <button type="button" className="accept" onClick={() => choose("accept")}>
        Accept
      </button>
      <button type="button" className="deny" onClick={() => choose("deny")}>
        Deny
      </button>
    </div>
  );
}
