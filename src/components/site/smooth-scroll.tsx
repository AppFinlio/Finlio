"use client";

import { useEffect } from "react";

/** Share of the distance still to go that's covered every 60th of a second. */
const GLIDE = 0.14;

/** Whether something under the pointer (a list, a menu) can scroll by itself, so it should. */
function scrollsItself(from: EventTarget | null) {
  for (let el = from instanceof Element ? from : null; el && el !== document.body; el = el.parentElement) {
    if (el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)) return true;
  }
  return false;
}

/**
 * Glides the page to where a mouse wheel sends it, in place of jumping there a notch at a time.
 * Touch, the keyboard, the scrollbar and trackpads already move smoothly, so those stay the browser's own.
 */
export function SmoothScroll() {
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let target = 0;
    let at = 0;
    let frame = 0;
    let before = 0;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const step = (now: number) => {
      // Something else moved the page (a link, the keyboard, a drag): it wins.
      if (Math.abs(window.scrollY - at) > 2) return stop();
      // The first frame can be stamped a moment before the wheel event that asked for it.
      const ticks = Math.max(0, Math.min(now - before, 50)) / (1000 / 60);
      before = now;
      at += (target - at) * (1 - Math.pow(1 - GLIDE, ticks));
      const done = Math.abs(target - at) < 0.5;
      if (done) at = target;
      window.scrollTo({ top: at, behavior: "instant" });
      frame = done ? 0 : requestAnimationFrame(step);
    };

    const onWheel = (event: WheelEvent) => {
      if (still.matches || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey) return;
      // Trackpads send many small steps and glide by themselves; a wheel sends few big ones.
      const wheel = event.deltaMode !== 0 || (event.deltaX === 0 && Math.abs(event.deltaY) >= 50 && Number.isInteger(event.deltaY));
      if (!wheel && !frame) return;
      if (!event.deltaY || scrollsItself(event.target)) return;
      event.preventDefault();

      const unit = event.deltaMode === 1 ? 32 : event.deltaMode === 2 ? window.innerHeight : 1;
      const end = document.documentElement.scrollHeight - window.innerHeight;
      if (!frame) target = at = window.scrollY;
      target = Math.max(0, Math.min(end, target + event.deltaY * unit));
      if (!frame) {
        before = performance.now();
        frame = requestAnimationFrame(step);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    // A press, a link or a key takes over at once, before the glide can pull against it.
    const takeovers = ["pointerdown", "click", "keydown"] as const;
    for (const name of takeovers) window.addEventListener(name, stop, { capture: true });
    return () => {
      stop();
      for (const name of takeovers) window.removeEventListener(name, stop, { capture: true });
      window.removeEventListener("wheel", onWheel);
    };
  }, []);

  return null;
}
