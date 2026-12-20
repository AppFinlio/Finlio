import Link from "next/link";
import { Reveal } from "@/components/site/reveal";
import { MkQuotes } from "./quotes";

/**
 * Mobbin's customer-stories block. The stories here are placeholder text: replace them with real
 * ones (with permission) before launch. The quotes are in lib/quotes.ts.
 */
const STORIES = [
  { title: "Customer story headline goes here", tag: "Household" },
  { title: "Customer story headline goes here", tag: "Freelancer" },
  { title: "Customer story headline goes here", tag: "Family" },
];

export function MkStories() {
  return (
    <section className="mk-stories section-anchor" id="stories">
      <div className="mk-band">
        <div className="mk-stories-head">
          <Reveal>
            <h2 className="mk-section-title mk-left">
              <span className="t-stagger-line">Trusted by households that run on Finlio.</span>
            </h2>
          </Reveal>
          <Link href="/" className="mk-link">Read stories</Link>
        </div>
        <div className="mk-story-grid">
          {STORIES.map((story, i) => (
            <article className="mk-story" key={i}>
              <div className="mk-story-art" data-i={i} />
              <h3>{story.title}</h3>
              <p>
                {story.tag} <span aria-hidden>·</span> Read story
              </p>
            </article>
          ))}
        </div>
        <MkQuotes />
      </div>
    </section>
  );
}
