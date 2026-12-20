import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";

/*
 * The Finlio dashboard, drawn in the app's own dark palette: near-black canvas, flat cards, one mint accent.
 * It isn't built yet, so this is the design for it. Every figure is the app's sample month on 15 December,
 * the same one the phone screens show.
 */
const inr = (amount: number) => `${amount < 0 ? "−" : ""}₹${Math.abs(amount).toLocaleString("en-IN")}`;

/** Spent on each day, from the app's sample data. Rent goes out on the 1st. */
const DECEMBER = [15640, 920, 1480, 610, 2240, 1890, 760, 1130, 540, 3120, 870, 1310, 1650, 980, 2480];
const NOVEMBER = [
  16100, 1350, 1720, 980, 2650, 2310, 1240, 1460, 890, 3380, 1210, 1690, 2040, 1320, 2760, 1080, 1530, 1870,
  1190, 3010, 2290, 970, 1610, 3720, 2050, 1160, 1740, 2520, 1490, 1310,
];
const BUDGET = 65000;

const CATEGORIES = [
  { name: "Rent", amount: 15000, color: "#6e9bff" },
  { name: "Food & dining", amount: 8660, color: "#ffa45c" },
  { name: "Shopping", amount: 4540, color: "#f07dae" },
  { name: "Travel", amount: 3090, color: "#a48cff" },
  { name: "Bills", amount: 2470, color: "#e8c55a" },
  { name: "Other", amount: 1860, color: "#8f98a3" },
];
const SPENT = DECEMBER.reduce((sum, day) => sum + day, 0);

const ICONS = {
  home: <path d="M4 11 12 4l8 7v9h-5v-6H9v6H4v-9Z" />,
  list: <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />,
  wallet: <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H17v3M4 7.5V17a2 2 0 0 0 2 2h13a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H5M16 13.5h.01" />,
  goal: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3.5" /></>,
  bank: <path d="M3.5 9.5 12 4.5l8.5 5h-17ZM6 10v7M10 10v7M14 10v7M18 10v7M3.5 20h17" />,
  chart: <path d="M4 20h16M7 16v-4M12 16V6M17 16v-7" />,
  food: <path d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 1.5-3 4-3 7h3v11" />,
  car: <path d="M4 16v-4l2-5.5h12L20 12v4H4ZM4 12h16M7 16v2.5M17 16v2.5" />,
  bag: <path d="M5 8h14l-1 13H6L5 8ZM9 8a3 3 0 0 1 6 0" />,
  bolt: <path d="M13 3 5 13.5h6L10 21l9-11h-6l0-7Z" />,
  search: <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM16 16l4 4" />,
  plus: <path d="M12 5v14M5 12h14" />,
  down: <path d="M12 5v14M6 13l6 6 6-6" />,
} satisfies Record<string, ReactNode>;

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {ICONS[name]}
    </svg>
  );
}

const MENU: { icon: keyof typeof ICONS; label: string }[] = [
  { icon: "home", label: "Overview" },
  { icon: "list", label: "Transactions" },
  { icon: "wallet", label: "Budget" },
  { icon: "goal", label: "Goals" },
  { icon: "bank", label: "Accounts" },
  { icon: "chart", label: "Analytics" },
];

const PAYMENTS: { name: string; note: string; amount: number; icon: keyof typeof ICONS; color: string; incoming?: boolean }[] = [
  { name: "Swiggy", note: "Food & dining · Today", amount: 386, icon: "food", color: "#ffa45c" },
  { name: "Uber", note: "Travel · Today", amount: 214, icon: "car", color: "#a48cff" },
  { name: "Myntra refund", note: "Shopping · 14 Dec", amount: 1499, icon: "bag", color: "#f07dae", incoming: true },
  { name: "BigBasket", note: "Food & dining · 14 Dec", amount: 1240, icon: "food", color: "#ffa45c" },
  { name: "Electricity bill", note: "Bills · 13 Dec", amount: 1860, icon: "bolt", color: "#e8c55a" },
];

const ACCOUNTS = [
  { name: "Savings", amount: 162300 },
  { name: "Salary account", amount: 99100 },
  { name: "Credit card", amount: -17450 },
];

const GOALS = [
  { name: "New bike", percent: 68 },
  { name: "Emergency fund", percent: 30 },
];

/* The chart: spending added up day by day, this month over last, against the budget. */
const W = 640;
const H = 220;
const TOP = 72000;
const x = (day: number) => ((day - 1) / 30) * W;
const y = (amount: number) => H - (amount / TOP) * H;

function runningLine(days: number[]) {
  let total = 0;
  return days.map((spent, i) => `${i ? "L" : "M"}${x(i + 1).toFixed(1)} ${y((total += spent)).toFixed(1)}`).join("");
}
const THIS_LINE = runningLine(DECEMBER);
const LAST_LINE = runningLine(NOVEMBER);

function SpendingChart() {
  const at = (left: number, top: number) => ({ left: `${(left / W) * 100}%`, top: `${(top / H) * 100}%` });
  return (
    <div className="dash-chart">
      <div className="dash-plot">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden>
          <defs>
            <linearGradient id="dash-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7ce0a3" stopOpacity="0.28" />
              <stop offset="1" stopColor="#7ce0a3" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="dash-budget-line" d={`M0 ${y(BUDGET)}H${W}`} />
          <path className="dash-last-line" d={LAST_LINE} />
          <path d={`${THIS_LINE}L${x(15)} ${H}L${x(1)} ${H}Z`} fill="url(#dash-fill)" />
          <path className="dash-this-line" d={THIS_LINE} />
        </svg>
        <span className="dash-tag" style={at(0, y(BUDGET))}>Budget ₹65k</span>
        <i className="dash-dot" style={at(x(15), y(SPENT))} />
        <b className="dash-tip" style={at(x(15), y(SPENT))}>₹35.6k today</b>
        <span className="dash-tag is-last" style={{ top: `${(y(50000) / H) * 100}%` }}>November</span>
      </div>
      <div className="dash-days"><span>1</span><span>11</span><span>21</span><span>31</span></div>
    </div>
  );
}

export function Dashboard() {
  return (
    <div
      className="dash"
      role="img"
      aria-label="The Finlio dashboard: ₹35,620 spent in December, ₹29,380 left of a ₹65,000 budget, where it went, recent payments, accounts and goals"
    >
      <div className="dash-side">
        <div className="dash-brand"><Image src="/finlio-logo.png" width={84} height={84} alt="" /><b>Finlio</b></div>
        {MENU.map((item, i) => (
          <span key={item.label} className={`dash-menu ${i === 0 ? "is-on" : ""}`}><Icon name={item.icon} /><em>{item.label}</em></span>
        ))}
        <span className="dash-menu dash-menu-chat"><Image src="/finlio-logo.png" width={60} height={60} alt="" /><em>Finlio Chat</em></span>
        <span className="dash-me"><i>R</i><em>Riya</em></span>
      </div>

      <div className="dash-main">
        <div className="dash-top">
          <div className="dash-brand"><Image src="/finlio-logo.png" width={84} height={84} alt="" /><b>Finlio</b></div>
          <div className="dash-hello"><small>Good evening</small><b>Riya</b></div>
          <span className="dash-search"><Icon name="search" />Search payments</span>
          <span className="dash-month">December</span>
          <span className="dash-add"><Icon name="plus" /><em>Add spend</em></span>
        </div>

        <div className="dash-grid">
          <div className="dash-card dash-spent">
            <div className="dash-spent-head">
              <div>
                <small>Spent in December</small>
                <p className="dash-big"><span>₹</span>35,620</p>
              </div>
              <p className="dash-good"><i><Icon name="down" /></i>13% less than November by now</p>
            </div>
            <SpendingChart />
          </div>

          <div className="dash-card dash-left">
            <small>Left to spend</small>
            <p className="dash-mid">₹29,380</p>
            <div className="dash-meter"><i style={{ width: `${(SPENT / BUDGET) * 100}%` }} /></div>
            <p className="dash-row"><span>55% of ₹65,000 used</span><span>16 days to go</span></p>
          </div>

          <div className="dash-card dash-ask">
            <p><Image src="/finlio-logo.png" width={72} height={72} alt="" /><span>Food delivery is up <b>18%</b> on November. A weekly cap of ₹1,500 would keep it in check.</span></p>
            <span className="dash-cap">Set a ₹1,500 weekly cap</span>
            <span className="dash-input">Ask Finlio anything</span>
          </div>

          <div className="dash-card dash-where">
            <h4>Where it went</h4>
            <div className="dash-split">
              {CATEGORIES.map((c) => <i key={c.name} style={{ flexGrow: c.amount, background: c.color }} />)}
            </div>
            {CATEGORIES.map((c) => (
              <p className="dash-row" key={c.name}>
                <span><i style={{ background: c.color }} />{c.name}</span>
                <span><small>{Math.round((c.amount / SPENT) * 100)}%</small><b>{inr(c.amount)}</b></span>
              </p>
            ))}
          </div>

          <div className="dash-card dash-pays">
            <h4>Transactions</h4>
            {PAYMENTS.map((p) => (
              <div className="dash-pay" key={p.name}>
                <i style={{ "--c": p.color } as CSSProperties}><Icon name={p.icon} /></i>
                <span><b>{p.name}</b><small>{p.note}</small></span>
                <b className={p.incoming ? "is-in" : undefined}>{p.incoming ? "+" : ""}{inr(p.amount)}</b>
              </div>
            ))}
          </div>

          <div className="dash-stack">
            <div className="dash-card">
              <h4>Accounts<span>₹2,43,950</span></h4>
              {ACCOUNTS.map((a) => <p className="dash-row" key={a.name}><span>{a.name}</span><b>{inr(a.amount)}</b></p>)}
            </div>
            <div className="dash-card">
              <h4>Goals</h4>
              {GOALS.map((g) => (
                <div key={g.name}>
                  <p className="dash-row"><span>{g.name}</span><b>{g.percent}%</b></p>
                  <div className="dash-meter"><i style={{ width: `${g.percent}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
