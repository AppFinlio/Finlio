"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Faq } from "@/components/ui/faq";
import { FinlioMark } from "@/components/site/logo";
import { SlidingTabs } from "@/components/site/tabs";
import { FAMILY, PRO, type Billing, type Members } from "@/lib/plans";

export default function PricingPage() {
  const [billing, setBilling] = useState<Billing>("yearly");
  const [members, setMembers] = useState<Members>("4");
  const yearly = billing === "yearly";
  const family = FAMILY[members];
  const pro = PRO[billing];
  const familyPrice = family[billing];

  return (
    <>
      <header className="page-hero">
        <h1 className="lede" style={{ maxWidth: 640 }}>
          Simple pricing.
        </h1>
        <p className="copy">Start free. Pro and Family add chat without a cap, statements, and MCP.</p>
      </header>
      <div className="billing-row">
        <SlidingTabs
          label="Billing"
          value={billing}
          onChange={setBilling}
          options={[
            { id: "yearly", label: "Yearly" },
            { id: "monthly", label: "Monthly" },
          ]}
        />
        <SlidingTabs
          label="Family size"
          value={members}
          onChange={setMembers}
          options={[
            { id: "2", label: "2" },
            { id: "4", label: "4" },
            { id: "6", label: "6" },
          ]}
        />
      </div>
      <div className="plans">
        <article className="plan">
          <h3>Free</h3>
          <div className="price">
            <AnimatedCounter value={0} prefix="₹" grouping="indian" />
          </div>
          <p style={{ margin: 0, color: "#777" }}>For a household getting the month in one place.</p>
          <ul>
            <li>Spending, income, and what’s left</li>
            <li>A few goals</li>
            <li>The empty library, until you fill it</li>
          </ul>
          <Link href="/signup" className="btn btn-light">
            Join for free
          </Link>
        </article>
        <article className="plan">
          <h3>Pro</h3>
          <div className="price">
            <AnimatedCounter value={pro} prefix="₹" grouping="indian" duration={0.7} />
          </div>
          <p style={{ margin: 0, color: "#777" }}>{yearly ? "per year · 7-day trial" : "per month · 7-day trial"}</p>
          <ul>
            <li>Unlimited Finlio chat</li>
            <li>Download and share statements</li>
            <li>MCP for ChatGPT, Claude, Gemini, and Grok</li>
            <li>Unlimited goals</li>
          </ul>
          <Link href="/signup" className="btn btn-dark">
            Start Pro
          </Link>
        </article>
        <article className="plan">
          <h3>Family · {members}</h3>
          <div className="price">
            <AnimatedCounter value={familyPrice} prefix="₹" grouping="indian" duration={0.7} />
          </div>
          <p style={{ margin: 0, color: "#777" }}>{yearly ? "per year, shared" : "per month, shared"}</p>
          <ul>
            <li>Everything in Pro</li>
            <li>{members} people on one household</li>
            <li>One number everyone can trust</li>
          </ul>
          <Link href="/signup" className="btn btn-light">
            Start Family
          </Link>
        </article>
      </div>
      <div className="faq-wrap">
        <h2>Questions</h2>
        <Faq
          accent="#0a0a0a"
          avatar={<FinlioMark size={22} />}
          items={[
            {
              id: "trial",
              question: "How does the trial work?",
              answer: "Pro and Family include 7 days. You pick the plan here, then finish in the Finlio app.",
            },
            {
              id: "mcp",
              question: "Which agents can connect?",
              answer: "ChatGPT, Claude, Gemini, and Grok, on Pro and Family, through MCP.",
            },
            {
              id: "family",
              question: "Can the family size change?",
              answer: "Yes. Two, four, or six. The price on this page follows the size you pick.",
            },
          ]}
        />
      </div>
    </>
  );
}
