"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/site/reveal";
import { Phone, type ScreenName } from "./phone";

/** The stage: one panel that stays put while you scroll, with each feature taking its turn on it. */
type Act = { screen: ScreenName; tab: string; title: string; text: string; tint: string };

const ACTS: Act[] = [
  {
    screen: "money",
    tab: "Budget",
    title: "One number to check",
    text: "Set what you want to spend in a month. Finlio keeps count of what’s left, so you don’t have to.",
    tint: "#dff5e7",
  },
  {
    screen: "add",
    tab: "Sorting",
    title: "Type it. It’s sorted.",
    text: "Write “Swiggy” and Finlio files it under Food. Write “Uber” and it goes to Travel. Pick another with a tap.",
    tint: "#ffe9da",
  },
  {
    screen: "chat",
    tab: "Chat",
    title: "Ask it like a friend",
    text: "Where did it go? Am I on track? What can I save? Finlio answers from your own payments, in a few sentences.",
    tint: "#dcf1ff",
  },
  {
    screen: "goals",
    tab: "Goals",
    title: "Save for something real",
    text: "Name it, give it a target and a date. Finlio works out what to put away each month.",
    tint: "#e9e4ff",
  },
];

export function MkStage() {
  const run = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = run.current;
      const pinned = el?.firstElementChild;
      if (!el || !pinned) return;
      const top = parseFloat(getComputedStyle(pinned).top) || 0;
      const travel = el.offsetHeight - pinned.clientHeight;
      const progress = (top - el.getBoundingClientRect().top) / travel;
      setActive(Math.max(0, Math.min(ACTS.length - 1, Math.floor(progress * ACTS.length))));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /** Scrolls to the middle of an act's turn, so the page and the stage always agree. */
  const goTo = (index: number) => {
    const el = run.current;
    const pinned = el?.firstElementChild;
    if (!el || !pinned) return;
    const top = parseFloat(getComputedStyle(pinned).top) || 0;
    const travel = el.offsetHeight - pinned.clientHeight;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: window.scrollY + el.getBoundingClientRect().top - top + (travel * (index + 0.5)) / ACTS.length,
      behavior: still ? "auto" : "smooth",
    });
  };

  return (
    <section className="mk-stage section-anchor" id="features">
      <div className="mk-band">
        <Reveal>
          <h2 className="mk-section-title">
            <span className="t-stagger-line t-stagger-line--1">Your whole month,</span>
            <span className="t-stagger-line t-stagger-line--2">one scene at a time.</span>
          </h2>
        </Reveal>
      </div>
      <div className="st-run" ref={run}>
        <div className="st-pinned">
          <div className="st-panel" style={{ backgroundColor: ACTS[active].tint }}>
            <div className="st-side">
              <div className="st-acts">
                {ACTS.map((act, i) => (
                  <div key={act.screen} className={`st-act ${i === active ? "is-on" : ""}`}>
                    <h3>{act.title}</h3>
                    <p>{act.text}</p>
                  </div>
                ))}
              </div>
              <div className="st-tabs" role="group" aria-label="Features">
                {ACTS.map((act, i) => (
                  <button key={act.screen} type="button" aria-current={i === active ? "step" : undefined} onClick={() => goTo(i)}>
                    {act.tab}
                  </button>
                ))}
              </div>
            </div>
            <div className="st-floor">
              {ACTS.map((act, i) => (
                <div key={act.screen} className={`st-phone ${i === active ? "is-on" : i < active ? "is-done" : ""}`}>
                  <Phone screen={act.screen} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
