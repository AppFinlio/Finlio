"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { GLYPHS, GlyphTile, MONEY, type Glyph } from "./icons";

type Tile = { name: string; face: ReactNode };

const logo = (name: string, src: string, bg: string, look = ""): Tile => ({
  name,
  face: (
    <span className={`logo-tile ${look}`} style={{ background: bg }}>
      <Image src={src} width={96} height={96} alt="" />
    </span>
  ),
});
const glyphs = (list: Glyph[]): Tile[] => list.map((glyph) => ({ name: glyph.name, face: <GlyphTile glyph={glyph} /> }));

/** Finlio and the assistants it works with, then money, then the places it goes. */
const LOGOS: Tile[] = [
  logo("Finlio", "/finlio-logo.png", "#dff4ff", "is-finlio"),
  logo("ChatGPT", "/logos/chatgpt.svg", "#fff"),
  logo("Claude", "/logos/claude.svg", "#d97757", "is-white"),
  logo("Gemini", "/logos/gemini.svg", "#fff"),
  logo("Grok", "/logos/grok.svg", "#000", "is-white"),
];
const MONEY_TILES = glyphs(MONEY);
const CATEGORY_TILES = glyphs(GLYPHS.filter((glyph) => !["Salary", "Goals"].includes(glyph.name)));

/** An inline icon in the headline that rolls to the next one, like Mobbin's app-icon reels. */
function Slot({ tiles, tick }: { tiles: Tile[]; tick: number }) {
  return (
    <span className="slot" aria-hidden>
      <span className="slot-reel" style={{ transform: `translateY(${-(tick % tiles.length) * 100}%)` }}>
        {tiles.map((tile) => (
          <span className="slot-cell" key={tile.name}>{tile.face}</span>
        ))}
      </span>
    </span>
  );
}

export function MkHero() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 2400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="mk-hero section-anchor" id="intro">
      <h1 className="mk-hero-title">
        <span className="mk-line">
          Talk to <Slot tiles={LOGOS} tick={tick} /> your
        </span>{" "}
        <span className="mk-line mk-line-2">
          money. <Slot tiles={MONEY_TILES} tick={tick} /> Now it
        </span>{" "}
        <span className="mk-line mk-line-3">
          talks <Slot tiles={CATEGORY_TILES} tick={tick} /> back.
        </span>
      </h1>
      <p className="mk-hero-sub">
        Track spending, set a budget, save for goals.{" "}
        <br />
        Ask Finlio, or the AI you already use.
      </p>
      <div className="mk-actions mk-hero-sub-reveal">
        <Link href="/signup" className="mk-btn mk-btn-dark">Join for free</Link>
        <Link href="/pricing" className="mk-btn mk-btn-light">See plans</Link>
      </div>
    </section>
  );
}
