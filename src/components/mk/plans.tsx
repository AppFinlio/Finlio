"use client";

import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/site/reveal";
import { SlidingTabs } from "@/components/site/tabs";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { FAMILY, PRO, type Billing, type Members } from "@/lib/plans";

const inr = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

function Price({ price, billing }: { price: { monthly: number; yearly: number }; billing: Billing }) {
  const yearly = billing === "yearly";
  return (
    <div className="pl-price">
      <strong>
        <AnimatedCounter value={yearly ? Math.round(price.yearly / 12) : price.monthly} prefix="₹" grouping="indian" duration={0.6} />
      </strong>
      <span>
        per month
        <br />
        {yearly ? `billed ${inr(price.yearly)} a year` : "billed monthly"}
      </span>
    </div>
  );
}

function Points({ lead, items }: { lead?: string; items: string[] }) {
  return (
    <>
      {lead ? <p className="pl-lead">{lead}</p> : null}
      <ul>
        {items.map((item) => (
          <li key={item}>
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
              <circle cx="11" cy="11" r="11" />
              <path d="m6.8 11.3 2.8 2.8 5.6-6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export function MkPlans() {
  const [billing, setBilling] = useState<Billing>("yearly");
  const [members, setMembers] = useState<Members>("4");

  return (
    <section className="mk-plans section-anchor" id="plans">
      <div className="mk-band">
        <Reveal>
          <h2 className="mk-section-title">
            <span className="t-stagger-line">Start free. Pay when it helps.</span>
          </h2>
        </Reveal>
        <div className="pl-billing">
          <SlidingTabs
            label="Billing"
            value={billing}
            onChange={setBilling}
            options={[{ id: "yearly", label: "Yearly" }, { id: "monthly", label: "Monthly" }]}
          />
        </div>
        <div className="pl-row">
          <article className="pl-card">
            <h3>Free</h3>
            <p className="pl-for">For getting your month in one place</p>
            <div className="pl-price"><strong>₹0</strong></div>
            <Link href="/signup" className="pl-btn">Join for free</Link>
            <p className="pl-note">No card needed</p>
            <Points items={["Spending, income and what’s left", "Payments sorted for you", "A few goals", "Export your data"]} />
          </article>

          <article className="pl-card is-lit">
            <h3>Pro <span className="pl-tag">7 days free</span></h3>
            <p className="pl-for">For knowing it all, any time you ask</p>
            <Price price={PRO} billing={billing} />
            <Link href="/signup" className="pl-btn is-solid">Start Pro</Link>
            <p className="pl-note">For one person</p>
            <Points
              lead="Everything in Free, plus"
              items={["Finlio Chat without a cap", "Unlimited goals", "Download and share statements", "Connect ChatGPT, Claude, Gemini and Grok"]}
            />
          </article>

          <article className="pl-card">
            <h3>Family <span className="pl-tag">7 days free</span></h3>
            <p className="pl-for">For a household that shares the bills</p>
            <Price price={FAMILY[members]} billing={billing} />
            <Link href="/signup" className="pl-btn">Start Family</Link>
            <div className="pl-note pl-size">
              For
              <SlidingTabs
                label="Family size"
                value={members}
                onChange={setMembers}
                options={[{ id: "2", label: "2" }, { id: "4", label: "4" }, { id: "6", label: "6" }]}
              />
              people
            </div>
            <Points
              lead="Everything in Pro, plus"
              items={["What each person has spent", "One total for the household", "One bill for everyone"]}
            />
          </article>
        </div>
      </div>
    </section>
  );
}
