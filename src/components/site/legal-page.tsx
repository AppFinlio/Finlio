import type { ReactNode } from "react";
import { IS_DRAFT, LEGAL } from "@/lib/legal";
import { LegalNav } from "./legal-nav";

export type LegalSection = { id: string; title: string; body: ReactNode };

const spell = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** The Terms and Privacy pages: the short version first, then each section beside a list of them all. */
export function LegalPage({
  title,
  lead,
  short,
  sections,
}: {
  title: string;
  lead: string;
  /** The whole page in a few lines. */
  short: { title: string; text: string }[];
  sections: LegalSection[];
}) {
  const list = sections.map(({ id, title: name }) => ({ id, title: name }));
  return (
    <div className="lg">
      <header className="lg-head">
        <h1>{title}</h1>
        <p>{lead}</p>
        {IS_DRAFT ? (
          <p className="lg-draft"><b>Draft</b> Finlio isn’t out yet, so this page isn’t in force.</p>
        ) : (
          <p className="lg-date">In force from {spell.format(new Date(LEGAL.inForce!))}</p>
        )}
      </header>

      <section className="lg-short" aria-label="The short version">
        {short.map((point) => (
          <div key={point.title}>
            <h2>{point.title}</h2>
            <p>{point.text}</p>
          </div>
        ))}
      </section>

      <div className="lg-grid">
        <details className="lg-menu">
          <summary>On this page</summary>
          <LegalNav sections={list} />
        </details>
        <nav className="lg-side" aria-label="On this page">
          <LegalNav sections={list} />
        </nav>
        <div className="lg-body">
          {sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              {section.body}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

/** How to reach the people behind Finlio, once there's an address to give. */
export function Contact({ about }: { about: string }) {
  return (
    <>
      {LEGAL.operator ? <p>Finlio is run by {LEGAL.operator}.</p> : null}
      {LEGAL.email ? (
        <p>Write to <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> about {about}.</p>
      ) : (
        <p>We’ll put an address for {about} here before Finlio opens.</p>
      )}
    </>
  );
}
