"use client";

import { useState } from "react";
import Link from "next/link";
import { ModelPicker, type PickerModel } from "@/components/ui/model-picker";
import { StreamingResponse } from "@/components/ui/streaming-response";
import { AiLogo } from "./ai-logo";
import { Reveal } from "./reveal";

const REPLIES: Record<string, string> = {
  chatgpt:
    "This month you've spent ₹41,760 and have **₹18,240 left**. Rent is 41% of it, food 12%. The Goa trip still fits: ₹2,000 a week gets you there by August.",
  claude:
    "Most of the money went where you planned: rent, groceries, the school run. Two things stand out: a duplicate ₹1,299 charge, and Swiggy running about ₹900 above March. The Goa goal still fits if food comes back to normal.",
  gemini:
    "Spent ₹41,760 · Left ₹18,240. Top categories: Rent ₹22,000, Food ₹6,420, Travel ₹3,900. Goa trip: 35% funded, on pace for August.",
  grok:
    "You're fine. ₹18,240 left, rent's covered, and the Goa trip survives. The Swiggy habit is the only thing to argue about.",
};

const MODELS: PickerModel[] = [
  { id: "chatgpt", name: "ChatGPT", provider: "OpenAI", icon: <AiLogo brand="chatgpt" />, description: "Reads the month back in plain language.", speed: 4, intelligence: 4 },
  { id: "claude", name: "Claude", provider: "Anthropic", icon: <AiLogo brand="claude" />, description: "Keeps goals and statements in the same thread.", speed: 3, intelligence: 5 },
  { id: "gemini", name: "Gemini", provider: "Google", icon: <AiLogo brand="gemini" />, description: "Groups spending once the month has shape.", speed: 5, intelligence: 4 },
  { id: "grok", name: "Grok", provider: "xAI", icon: <AiLogo brand="grok" />, description: "A shorter read on what’s actually left.", speed: 5, intelligence: 3 },
];

export function Agents() {
  const [model, setModel] = useState("chatgpt");
  const [run, setRun] = useState(0);

  return (
    <section className="section section-anchor" id="agents">
      <div className="agents">
        <div>
          <Reveal>
            <h2 className="lede">
              <span className="t-stagger-line t-stagger-line--1">Already talk to your AI?</span>
              <span className="t-stagger-line t-stagger-line--2 lede-soft">Now it knows your money.</span>
            </h2>
            <p className="copy" style={{ fontSize: "clamp(1.1rem, 1.8vw, 1.35rem)" }}>
              <span className="t-stagger-line t-stagger-line--3">Connect Finlio to ChatGPT, Claude, Gemini, or Grok.</span>
              <span className="t-stagger-line t-stagger-line--4">Ask in the app you already use. Get answers from your real ledger.</span>
            </p>
          </Reveal>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 14, marginTop: 28 }}>
            <Link href="/mcp" className="btn btn-dark">
              Connect your AI
            </Link>
            <span style={{ color: "var(--muted)", fontSize: 14.5 }}>Available on Pro & Family plans</span>
          </div>
          <div className="provider-row">
            {[
              ["ChatGPT", <AiLogo key="a" brand="chatgpt" />],
              ["Claude", <AiLogo key="b" brand="claude" />],
              ["Gemini", <AiLogo key="c" brand="gemini" />],
              ["Grok", <AiLogo key="d" brand="grok" />],
            ].map(([name, icon]) => (
              <div className="provider" key={name as string}>
                {icon}
                {name as string}
              </div>
            ))}
          </div>
        </div>
        <div className="agent-panel">
          <div className="ask">Show me where this month’s money went, and whether a goal still fits.</div>
          <div style={{ marginTop: 22 }}>
            <ModelPicker models={MODELS} value={model} onChange={setModel} />
          </div>
          <div className="reply">
            <StreamingResponse
              key={`${model}-${run}`}
              text={REPLIES[model]}
              status="streaming"
              onRetry={() => setRun((value) => value + 1)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
