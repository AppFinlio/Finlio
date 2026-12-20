import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/site/reveal";
import { DASHBOARD_URL } from "@/lib/links";
import { Phone } from "./phone";

/*
 * Finlio's three parts and how they join: the app records, the dashboard adds it up, and Finlio Chat
 * answers from both. The numbers are the app's own sample month, the same as in its screens.
 * The picture is a drawing. The dashboard is hosted on its own: DASHBOARD_URL in src/lib/links.ts says where.
 */
const inr = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

const MONTHS = [
  { name: "Jul", spent: 61200 },
  { name: "Aug", spent: 58900 },
  { name: "Sep", spent: 66400 },
  { name: "Oct", spent: 63100 },
  { name: "Nov", spent: 68640 },
  { name: "Dec", spent: 35620 },
];
const MOST = Math.max(...MONTHS.map((m) => m.spent));

const FIGURES = [
  { label: "Came in", amount: 86949 },
  { label: "Went out", amount: 35620 },
  { label: "Left", amount: 51329 },
];

const ACCOUNTS = [
  { name: "Savings", amount: "₹1,62,300" },
  { name: "Salary account", amount: "₹99,100" },
  { name: "Credit card", amount: "−₹17,450" },
];

const GOALS = [
  { name: "New bike", percent: 68 },
  { name: "Emergency fund", percent: 30 },
];

function MiniDashboard() {
  return (
    <div className="db" role="img" aria-label="Finlio dashboard: ₹86,949 came in, ₹35,620 went out, spending for six months, accounts and goals">
      <div className="db-bar"><Image src="/finlio-logo.png" width={64} height={64} alt="" /><span>Finlio</span></div>
      <div className="db-body">
        <div className="db-figures">
          {FIGURES.map((f) => (
            <div key={f.label}><small>{f.label}</small><b>{inr(f.amount)}</b></div>
          ))}
        </div>
        <div className="db-card db-trend">
          <p><b>Six months of spending</b><small>Usually ₹63.6k</small></p>
          <div className="db-bars">
            {MONTHS.map((m) => (
              <div key={m.name} className={m.name === "Dec" ? "is-now" : undefined}>
                <em>{(m.spent / 1000).toFixed(1)}k</em>
                <i style={{ "--share": m.spent / MOST } as CSSProperties} />
                <small>{m.name}</small>
              </div>
            ))}
          </div>
        </div>
        <div className="db-card">
          <p><b>Accounts</b><small>₹2,43,950</small></p>
          {ACCOUNTS.map((a) => (
            <div className="db-line" key={a.name}><span>{a.name}</span><b>{a.amount}</b></div>
          ))}
        </div>
        <div className="db-card">
          <p><b>Goals</b><small>₹1,13,000 saved</small></p>
          {GOALS.map((g) => (
            <div className="db-goal" key={g.name}>
              <div className="db-line"><span>{g.name}</span><b>{g.percent}%</b></div>
              <i><i style={{ width: `${g.percent}%` }} /></i>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MkTrio() {
  return (
    <section className="mk-trio section-anchor" id="how">
      <div className="mk-band">
        <Reveal>
          <h2 className="mk-section-title">
            <span className="t-stagger-line t-stagger-line--1">Track it on your phone.</span>
            <span className="t-stagger-line t-stagger-line--2">See it all on the web.</span>
            <span className="t-stagger-line t-stagger-line--3">Ask about any of it.</span>
          </h2>
        </Reveal>
        <div className="tr-grid">
          <article className="tr-card tr-app">
            <div className="tr-copy">
              <h3>The app</h3>
              <p>Record every expense and payment as it happens, on iPhone or Android.</p>
            </div>
            <div className="tr-phone"><Phone screen="home" /></div>
          </article>
          <article className="tr-card tr-dash">
            <div className="tr-copy">
              <h3>The dashboard <span>Preview</span></h3>
              <p>Months, accounts, investments and goals side by side on a big screen.</p>
              {DASHBOARD_URL ? <Link href={DASHBOARD_URL} className="tr-try">Try it</Link> : <span className="tr-try is-soon">Coming soon</span>}
            </div>
            <MiniDashboard />
          </article>
          <article className="tr-card tr-chat">
            <div className="tr-copy">
              <h3>Finlio Chat</h3>
              <p>One chat for both. Ask in the app or the dashboard. Each answers from what’s in it, and they join up once Finlio accounts open.</p>
            </div>
            <div className="tr-talk">
              <p className="tr-me">Can I buy ₹6,000 headphones this month?</p>
              <div className="tr-answer">
                <Image src="/finlio-logo.png" width={56} height={56} alt="" />
                <div>
                  <p>Yes. You’re heading for ₹57,610 in December, so this takes you to ₹63,610. That’s still ₹1,390 inside your budget, and about what you usually spend.</p>
                  <ul aria-label="Where the answer came from">
                    <li><b>App</b> ₹35,620 spent so far</li>
                    <li><b>Dashboard</b> a usual month is ₹63.6k</li>
                  </ul>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
