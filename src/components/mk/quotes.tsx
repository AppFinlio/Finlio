"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { QUOTES } from "@/lib/quotes";

const EACH_MS = 3000;

/**
 * One big customer quote that gives way to the next every 3 seconds. It waits while it's off screen, under the
 * pointer or focused, and stops for good once someone picks a quote. Under reduced motion only the dots change it.
 */
export function MkQuotes() {
  const [current, setCurrent] = useState(0);
  const [seen, setSeen] = useState(false);
  const [held, setHeld] = useState(false);
  const [picked, setPicked] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const watcher = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.35 });
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || held || picked || QUOTES.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const next = setTimeout(() => setCurrent((now) => (now + 1) % QUOTES.length), EACH_MS);
    return () => clearTimeout(next);
  }, [current, seen, held, picked]);

  return (
    <div
      ref={root}
      className="mk-quotes"
      role="group"
      aria-label="What customers say"
      onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <svg className="mk-quote-mark" viewBox="0 0 44 32" aria-hidden>
        <path d="M0 32V16C0 6 6 0 19 0v10c-5 0-7 2-7 6v16ZM24 32V16C24 6 30 0 43 0v10c-5 0-7 2-7 6v16Z" fill="currentColor" />
      </svg>
      {/* All in one place, so the section stays as tall as the longest. */}
      <div className="mk-quote-stack">
        {QUOTES.map((quote, i) => (
          <figure key={quote.text} className="mk-quote" data-on={i === current} aria-hidden={i !== current}>
            <blockquote>{quote.text}</blockquote>
            <figcaption>
              <span className="mk-quote-avatar">
                {quote.photo ? <Image src={quote.photo} width={132} height={132} alt="" /> : null}
              </span>
              <span>
                <b>{quote.name}</b>
                <small>{quote.about}</small>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      {QUOTES.length > 1 ? (
        <div className="mk-quote-dots">
          {QUOTES.map((quote, i) => (
            <button
              key={quote.text}
              type="button"
              aria-label={`Quote ${i + 1} of ${QUOTES.length}`}
              aria-current={i === current ? "true" : undefined}
              onClick={() => {
                setCurrent(i);
                setPicked(true);
              }}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
