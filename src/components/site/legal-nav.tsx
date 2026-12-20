"use client";

import { useEffect, useState } from "react";

/** The list of sections beside the text. It marks the one you're reading. */
export function LegalNav({ sections }: { sections: { id: string; title: string }[] }) {
  const [current, setCurrent] = useState(sections[0].id);

  useEffect(() => {
    const find = () => {
      const { scrollHeight } = document.documentElement;
      // The last sections are too short to ever reach the top.
      const atEnd = window.scrollY + window.innerHeight >= scrollHeight - 4;
      const passed = sections.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top <= 180;
      });
      setCurrent(atEnd ? sections[sections.length - 1].id : (passed.at(-1)?.id ?? sections[0].id));
    };
    find();
    window.addEventListener("scroll", find, { passive: true });
    window.addEventListener("resize", find);
    return () => {
      window.removeEventListener("scroll", find);
      window.removeEventListener("resize", find);
    };
  }, [sections]);

  return (
    <ul>
      {sections.map(({ id, title }) => (
        <li key={id}>
          <a href={`#${id}`} aria-current={id === current ? "location" : undefined}>{title}</a>
        </li>
      ))}
    </ul>
  );
}
