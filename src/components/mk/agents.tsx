"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AiLogo, type AiBrand } from "@/components/site/ai-logo";
import { Reveal } from "@/components/site/reveal";

/*
 * An example conversation, dressed as each assistant's own app. The month is the one in the app's
 * screens on this page: ₹35,620 spent in December.
 */
type Agent = { id: AiBrand; name: string; model: string; tool: string; answer: ReactNode; ask: string };

const AGENTS: Agent[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    model: "ChatGPT",
    tool: "Used Finlio",
    ask: "Ask anything",
    answer: <>You’ve spent <b>₹35,620</b> so far in December. Rent is the biggest part, and food comes next.</>,
  },
  {
    id: "claude",
    name: "Claude",
    model: "Claude",
    tool: "Read your payments from Finlio",
    ask: "Reply to Claude…",
    answer: <>You’ve spent ₹35,620 so far this month. Most of it is rent, which is fixed. Food is the one you can still change.</>,
  },
  {
    id: "gemini",
    name: "Gemini",
    model: "Gemini",
    tool: "Finlio",
    ask: "Ask Gemini",
    answer: <>Here’s where your money went in December. <b>Total so far: ₹35,620</b>, with these at the top:</>,
  },
  {
    id: "grok",
    name: "Grok",
    model: "Grok",
    tool: "Checked Finlio",
    ask: "What do you want to know?",
    answer: <>₹35,620 gone, and rent took the biggest bite. Food is next in line.</>,
  },
];

const TOP = [
  ["Rent", "42%", "₹15,000"],
  ["Food & dining", "24%", "₹8,660"],
  ["Shopping", "13%", "₹4,540"],
  ["Travel", "9%", "₹3,090"],
];

/** How long the question, the lookup and the finished answer each stay up. */
const BEATS = [900, 1500, 5200];

const icon = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function ChatWindow({ agent, step }: { agent: Agent; step: number }) {
  return (
    <div className={`cw cw-${agent.id}`}>
      <div className="cw-top" aria-hidden>
        <svg width="20" height="20" viewBox="0 0 20 20"><path {...icon} d="M3 6.5h14M3 13.5h9" /></svg>
        <span>{agent.model}</span>
        <svg width="20" height="20" viewBox="0 0 20 20"><path {...icon} d="M9 4H5.5A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16h9a1.5 1.5 0 0 0 1.5-1.5V11M8 12l.5-2.5L15 3l2 2-6.5 6.5L8 12Z" /></svg>
      </div>
      <div className="cw-thread">
        <p className="cw-me">Show me where my money went this month</p>
        <div className={`cw-tool ${step >= 1 ? "is-on" : ""} ${step === 1 ? "is-busy" : ""}`}>
          <Image src="/finlio-logo.png" width={40} height={40} alt="" />
          <span>{step === 1 ? "Looking in Finlio…" : agent.tool}</span>
        </div>
        <div className={`cw-reply ${step >= 2 ? "is-on" : ""}`}>
          <span className="cw-mark"><AiLogo brand={agent.id} /></span>
          <div>
            <p>{agent.answer}</p>
            <table>
              <tbody>
                {TOP.map(([name, share, amount]) => (
                  <tr key={name}><th scope="row">{name}</th><td>{share}</td><td>{amount}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="cw-ask" aria-hidden>
        <svg width="20" height="20" viewBox="0 0 20 20"><path {...icon} d="M10 4v12M4 10h12" /></svg>
        <span>{agent.ask}</span>
        <i><svg width="16" height="16" viewBox="0 0 16 16"><path {...icon} strokeWidth={2} d="M8 13V3M3.5 7.5 8 3l4.5 4.5" /></svg></i>
      </div>
    </div>
  );
}

export function MkAgents() {
  const panel = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [{ index, step }, setScene] = useState({ index: 0, step: 0 });
  // Once you pick an assistant, it stays on that one.
  const [picked, setPicked] = useState(false);

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting), { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const last = step === BEATS.length - 1;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (last && (picked || still)) return;
    const id = window.setTimeout(
      () => setScene(last ? { index: (index + 1) % AGENTS.length, step: 0 } : { index, step: still ? BEATS.length - 1 : step + 1 }),
      still ? 0 : BEATS[step],
    );
    return () => window.clearTimeout(id);
  }, [visible, index, step, picked]);

  const agent = AGENTS[index];

  return (
    <section className="mk-agents section-anchor" id="agents">
      <div className="mk-band mk-agents-grid">
        <div>
          <Reveal>
            <h2 className="mk-section-title mk-left">
              <span className="t-stagger-line t-stagger-line--1">Give your AI agents</span>
              <span className="t-stagger-line t-stagger-line--2">access to Finlio.</span>
            </h2>
          </Reveal>
          <div className="mk-agents-cta">
            <Link href="/mcp" className="mk-btn mk-btn-dark">Connect MCP</Link>
            <span>Available on Pro &amp; Family plans</span>
          </div>
          <div className="mk-providers" role="group" aria-label="See it in">
            {AGENTS.map((a, i) => (
              <button
                type="button"
                className="mk-provider"
                key={a.id}
                aria-pressed={i === index}
                onClick={() => {
                  setPicked(true);
                  setScene({ index: i, step: 0 });
                }}
              >
                <AiLogo brand={a.id} />
                {a.name}
              </button>
            ))}
          </div>
        </div>
        <div className="cw-wrap" ref={panel}>
          <ChatWindow key={agent.id} agent={agent} step={step} />
        </div>
      </div>
    </section>
  );
}
