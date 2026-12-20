"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

type Option<T extends string> = { id: T; label: string };

export function SlidingTabs<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (value: T) => void;
  options: Option<T>[];
  label: string;
}) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const pill = useRef<HTMLSpanElement>(null);
  const seen = useRef(false);

  const move = (animate: boolean) => {
    const index = options.findIndex((option) => option.id === value);
    const tab = buttons.current[index];
    const el = pill.current;
    if (!tab || !el) return;
    const write = () => {
      el.style.transform = `translateX(${tab.offsetLeft}px)`;
      el.style.width = `${tab.offsetWidth}px`;
    };
    if (!animate) {
      const previous = el.style.transition;
      el.style.transition = "none";
      write();
      void el.offsetWidth;
      el.style.transition = previous;
      return;
    }
    write();
  };

  const signature = options.map((option) => `${option.id}:${option.label}`).join("|");

  useLayoutEffect(() => {
    move(seen.current);
    seen.current = true;
    // The pill measures the active tab; signature covers label changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, signature]);

  useEffect(() => {
    const onResize = () => move(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // move reads the latest tab nodes; rebinding on value is enough.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, signature]);

  return (
    <div className="t-tabs" role="tablist" aria-label={label}>
      <span className="t-tabs-pill" ref={pill} aria-hidden />
      {options.map((option, index) => (
        <button
          key={option.id}
          ref={(node) => {
            buttons.current[index] = node;
          }}
          className="t-tab"
          type="button"
          role="tab"
          aria-selected={value === option.id}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
