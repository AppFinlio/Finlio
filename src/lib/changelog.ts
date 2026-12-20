/*
 * The changelog, newest first. To add an update, put a new entry at the top: the page builds itself from this.
 * `picture` is drawn in src/app/changelog/page.tsx: one or two phone screens, or cut-outs from the app.
 */
import type { ScreenName } from "@/components/mk/phone";

type Point = { name: string; text: string };

export type Update = {
  /** The address: /changelog#id */
  id: string;
  title: string;
  /** Year-month-day. */
  date: string;
  color: string;
  picture: { screens: ScreenName[] } | { cuts: { src: string; alt: string; width: number; height: number }[] };
  intro: string;
  points: Point[];
  improvements?: string[];
  fixes?: string[];
};

export const UPDATES: Update[] = [
  {
    id: "dashboard",
    title: "The dashboard, in preview",
    date: "2026-12-15",
    color: "#dcf7e6",
    picture: {
      cuts: [
        { src: "/app/dashboard-month.png", alt: "Spending this month against last month and the budget", width: 1071, height: 837 },
        { src: "/app/dashboard-worth.png", alt: "Net worth, split by kind of asset", width: 649, height: 829 },
      ],
    },
    intro: "Your whole money picture on one page, from today’s coffee to what you’re worth. Try it with sample data, then add your own.",
    points: [
      { name: "Money", text: "Search and sort every payment, set a limit for each category, and see where each month went." },
      { name: "Wealth", text: "Keep funds, shares, deposits, gold, property and loans together, with your gains and yearly return." },
      { name: "Import", text: "Bring in a bank statement or your holdings as a CSV file. Finlio spots the ones you already have, and any import can be undone." },
      { name: "Calculators", text: "Ten of them, from SIP and EMI to retirement." },
    ],
    improvements: ["What you add stays in your browser for now. It will join up with the app when Finlio accounts open."],
  },
  {
    id: "your-data",
    title: "Your data, your call",
    date: "2026-12-15",
    color: "#dcf1ff",
    picture: {
      cuts: [
        { src: "/app/family.png", alt: "What each person in the family has spent this month", width: 1059, height: 729 },
        { src: "/app/export.png", alt: "Exporting transactions between two dates", width: 1179, height: 1200 },
      ],
    },
    intro: "Take your payments with you, set a limit for the month, and see how the whole family is doing.",
    points: [
      { name: "Export your transactions", text: "Pick a start and end date and Finlio makes a file that opens in Excel, Numbers or Google Sheets." },
      { name: "A budget for the month", text: "Set what you want to spend in the Money tab. Finlio keeps count of what’s left and how many days are left to go." },
      { name: "Family spending", text: "On a Family plan, your profile shows what each person has spent this month." },
    ],
    improvements: [
      "You can now clear everything Finlio keeps on your phone, from your profile.",
      "Scrolling and opening your profile is quicker on Android.",
    ],
    fixes: ["Fixed the app closing when you opened Analytics on iPhone."],
  },
  {
    id: "goals-and-chat",
    title: "Goals, and a chat that knows your money",
    date: "2026-12-14",
    color: "#dff5e7",
    picture: { screens: ["goals", "chat"] },
    intro: "Save for something real, and ask about your month in your own words.",
    points: [
      { name: "Goals", text: "Name it, give it a target and a date. Finlio works out what to put away each month." },
      { name: "Finlio Chat", text: "Ask where your money went, whether you’re on track, or what you can save. The answer comes from your own payments." },
      { name: "Sorting as you type", text: "Write “Swiggy” and it goes under Food. Write “Uber” and it goes to Travel. You can always pick another." },
    ],
    improvements: [
      "Payments now show the logo of the shop or service.",
      "Swipe a payment to delete it.",
      "A calendar in Analytics shows what you spent each day.",
    ],
  },
  {
    id: "hello",
    title: "Hello, Finlio",
    date: "2026-12-13",
    color: "#ffe9dc",
    picture: { screens: ["home", "analytics"] },
    intro: "The first version: your month on one screen, on iPhone and Android.",
    points: [
      { name: "Home", text: "What you’ve spent, how that compares with last month, and your latest payments." },
      { name: "Analytics", text: "Six months side by side, and where the money went." },
      { name: "Clover", text: "Finlio’s face. It blinks, looks around, and shuts its eyes while you type your password." },
    ],
  },
];
