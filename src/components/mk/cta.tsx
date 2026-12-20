import Link from "next/link";
import { Reveal } from "@/components/site/reveal";

export function Cta() {
  return (
    <section className="mk-cta section-anchor" id="join">
      <Reveal>
        <h2 className="mk-cta-title">
          <span className="t-stagger-line t-stagger-line--1">Know where it goes.</span>
          <span className="t-stagger-line t-stagger-line--2">Decide where it grows.</span>
        </h2>
        <p className="mk-cta-sub t-stagger-line t-stagger-line--3">
          Finlio started as one household&rsquo;s spreadsheet of receipts. It&rsquo;s still that spreadsheet at heart,
          just with an agent that reads it for you.
        </p>
      </Reveal>
      <div className="mk-actions">
        <Link href="/signup" className="mk-btn mk-btn-dark">Join for free</Link>
        <Link href="/pricing" className="mk-btn mk-btn-light">See plans</Link>
      </div>
    </section>
  );
}
