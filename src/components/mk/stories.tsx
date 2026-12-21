import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { Reveal } from "@/components/site/reveal";
import { MkQuotes } from "./quotes";

/**
 * Mobbin's customer-stories block. These three are examples of how Finlio gets used, not real customers, and
 * each banner says so. Swap in real stories, with permission, before launch, and take the "Example story"
 * label off then. The quotes are in lib/quotes.ts.
 */
const STORIES: { title: string; tag: string; banner: ReactNode }[] = [
  {
    title: "Two salaries, one rent, and no more surprises at the end of the month",
    tag: "Household",
    banner: <HouseholdBanner />,
  },
  {
    title: "Paid on a different date every month, and still never caught short",
    tag: "Freelancer",
    banner: <FreelancerBanner />,
  },
  {
    title: "Four of us, one budget, and a Goa trip everyone chipped in for",
    tag: "Family",
    banner: <FamilyBanner />,
  },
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
            <article className="mk-story" key={story.tag}>
              <div className="mk-story-art" data-i={i}>
                <span className="mk-story-label">Example story</span>
                {story.banner}
              </div>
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

/* The banners: a corner of the app, as each story would show it. They're pictures, so screen readers skip them. */

function HouseholdBanner() {
  return (
    <div className="sb-panel" aria-hidden>
      <p className="sb-head"><span>December at home</span><b>82%</b></p>
      <p className="sb-big"><b>₹41,250</b> <small>of ₹50,000</small></p>
      <i className="sb-meter"><i style={{ width: "82%" }} /></i>
      <p className="sb-line"><span>Groceries</span><b>₹9,800</b></p>
      <p className="sb-line"><span>Electricity</span><b>₹2,140</b></p>
    </div>
  );
}

const INCOME = [
  { month: "Sep", amount: 62, day: "4th" },
  { month: "Oct", amount: 38, day: "19th" },
  { month: "Nov", amount: 91, day: "27th" },
  { month: "Dec", amount: 55, day: "11th" },
];

function FreelancerBanner() {
  return (
    <div className="sb-panel" aria-hidden>
      <p className="sb-head"><span>Money in</span><b>4 clients</b></p>
      <div className="sb-bars">
        {INCOME.map((m) => (
          <div key={m.month} className={m.month === "Dec" ? "is-now" : undefined}>
            <em>{m.day}</em>
            <i style={{ "--share": m.amount / 91 } as CSSProperties} />
            <small>{m.month}</small>
          </div>
        ))}
      </div>
      <p className="sb-pill">₹18,000 put aside for tax</p>
    </div>
  );
}

const FAMILY = [
  { initial: "A", color: "#7ce0a3" },
  { initial: "R", color: "#6e9bff" },
  { initial: "M", color: "#ffa45c" },
  { initial: "K", color: "#f07dae" },
];

function FamilyBanner() {
  return (
    <div className="sb-panel" aria-hidden>
      <p className="sb-head"><span>Goa in May</span><b>68%</b></p>
      <p className="sb-big"><b>₹54,400</b> <small>of ₹80,000</small></p>
      <i className="sb-meter"><i style={{ width: "68%" }} /></i>
      <div className="sb-people">
        {FAMILY.map((p) => (
          <span key={p.initial} style={{ "--c": p.color } as CSSProperties}>{p.initial}</span>
        ))}
        <small>all four adding to it</small>
      </div>
    </div>
  );
}
