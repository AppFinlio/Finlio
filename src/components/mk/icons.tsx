/** Category glyphs: the hero's inline slots cycle through these, the way Mobbin cycles app icons. */
export type Glyph = { bg: string; fg: string; path: React.ReactNode; name: string };

const s = { stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };

export const GLYPHS: Glyph[] = [
  { name: "Food", bg: "#ff8a3d", fg: "#fff", path: <><path {...s} d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10" /><path {...s} d="M16 3c-2 1.5-3 4-3 7h3v11" /></> },
  { name: "Travel", bg: "#41c4ff", fg: "#fff", path: <path {...s} d="M3 13.5 21 6l-4.5 13-4-5.5L3 13.5Zm9.5 0L21 6" /> },
  { name: "Bills", bg: "#ffd166", fg: "#1a1a1a", path: <><path {...s} d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" /><path {...s} d="M9 8h6M9 12h6" /></> },
  { name: "Shopping", bg: "#ff6b9a", fg: "#fff", path: <><path {...s} d="M5 8h14l-1 13H6L5 8Z" /><path {...s} d="M9 8a3 3 0 0 1 6 0" /></> },
  { name: "Salary", bg: "#7ce0a3", fg: "#0a2a17", path: <><rect {...s} x="3" y="6" width="18" height="12" rx="2" /><circle {...s} cx="12" cy="12" r="2.5" /></> },
  { name: "Goals", bg: "#8e7cff", fg: "#fff", path: <><circle {...s} cx="12" cy="12" r="8" /><circle {...s} cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="1.2" fill="currentColor" /></> },
  { name: "Home", bg: "#141414", fg: "#fff", path: <path {...s} d="M4 11 12 4l8 7v9h-5v-6H9v6H4v-9Z" /> },
  { name: "Health", bg: "#ff6b6b", fg: "#fff", path: <path {...s} d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /> },
];

/** Money itself: the headline's second slot. */
export const MONEY: Glyph[] = [
  { name: "Rupee", bg: "#22b573", fg: "#fff", path: <path {...s} strokeWidth={2.2} d="M7 5h10M7 9.5h10M7 5h3.5a4.5 4.5 0 0 1 0 9H7l7 6" /> },
  { name: "Wallet", bg: "#8e7cff", fg: "#fff", path: <><path {...s} d="M18 7V5a1 1 0 0 0-1-1H6a2.5 2.5 0 0 0 0 5h13a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a2.5 2.5 0 0 1-2.5-2.500v-11" /><circle cx="16" cy="14.5" r="1.3" fill="currentColor" /></> },
  { name: "Cash", bg: "#7ce0a3", fg: "#0a2a17", path: <><rect {...s} x="3" y="6" width="18" height="12" rx="2" /><circle {...s} cx="12" cy="12" r="2.5" /></> },
  { name: "Card", bg: "#2f6bff", fg: "#fff", path: <><rect {...s} x="3" y="5.5" width="18" height="13" rx="2.5" /><path {...s} d="M3 10h18M7 15h3" /></> },
  { name: "Savings", bg: "#ff8fb1", fg: "#5a0f2b", path: <><path {...s} d="M5 11c0-3 3-5 7-5 1.2 0 2.3.2 3.3.500L18 5v3.200c.8.7 1.3 1.5 1.6 2.300H21v4h-2c-.5.8-1.2 1.4-2 1.900V19h-3v-1.300a13 13 0 0 1-4 0V19H7v-2.600c-1.3-1-2-2.3-2-3.900Z" /><circle cx="15.5" cy="11" r="1" fill="currentColor" /></> },
  { name: "Bank", bg: "#ffd166", fg: "#3d2a00", path: <path {...s} d="M3 9.5 12 4l9 5.500H3ZM6 10v7M10 10v7M14 10v7M18 10v7M3 20h18" /> },
];

export function GlyphTile({ glyph, size }: { glyph: Glyph; size?: number }) {
  return (
    <span className="glyph" style={{ width: size ?? "100%", height: size ?? "100%", background: glyph.bg, color: glyph.fg }}>
      <svg viewBox="0 0 24 24" width="58%" height="58%" aria-hidden>
        {glyph.path}
      </svg>
    </span>
  );
}
