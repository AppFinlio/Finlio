"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";

/** Finlio's Clover with eyes that follow the pointer, like the app's. */
export function Clover({ size = 72 }: { size?: number }) {
  const face = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = face.current;
    if (!el) return;
    const follow = (event: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const x = event.clientX - (box.left + box.width / 2);
      const y = event.clientY - (box.top + box.height / 2);
      // Looking all the way over once the pointer is this far off.
      const reach = Math.max(Math.hypot(x, y), 260);
      el.style.setProperty("--x", (x / reach).toFixed(3));
      el.style.setProperty("--y", (y / reach).toFixed(3));
    };
    window.addEventListener("pointermove", follow, { passive: true });
    return () => window.removeEventListener("pointermove", follow);
  }, []);

  return (
    <span ref={face} className="clover" style={{ "--size": `${size}px` } as CSSProperties} aria-hidden>
      <Image src="/clover-body.png" width={208} height={208} alt="" preload draggable={false} />
      <span className="clover-eyes"><i /><i /></span>
    </span>
  );
}
