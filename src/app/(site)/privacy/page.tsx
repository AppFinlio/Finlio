import type { Metadata } from "next";
import Link from "next/link";
import { Contact, LegalPage, type LegalSection } from "@/components/site/legal-page";

export const metadata: Metadata = {
  title: "Privacy — Finlio",
  description: "What Finlio keeps, where it keeps it, and how to delete it.",
};

/* Written from what the code does. When the app or the website starts keeping or sending something new, change this too. */

const KEPT = [
  { what: "Payments you add", detail: "Name, amount, category and date", cloud: "Only if you turn it on" },
  { what: "Goals", detail: "Name, target, saved so far and deadline", cloud: "Only if you turn it on" },
  { what: "Profile", detail: "First name, monthly budget and plan", cloud: "Only if you turn it on" },
  { what: "Account", detail: "Email and password", cloud: "Yes, if you make an account" },
  { what: "Questions to Finlio Chat", detail: "What you type in the chat", cloud: "Never" },
];

const SHORT = [
  { title: "It stays on your phone", text: "Your payments, goals and budget are kept on your phone. They go online only if you turn that on." },
  { title: "We don’t sell it", text: "Your money is not our product. No ads, and no selling or renting what you keep in Finlio." },
  { title: "You can take it or delete it", text: "Export your payments as a file, or clear everything, from your profile." },
];

const SECTIONS: LegalSection[] = [
  {
    id: "what-we-keep",
    title: "What Finlio keeps",
    body: (
      <>
        <p>Only what you put in. Finlio doesn’t connect to your bank, read your messages, or look at your contacts, photos or location.</p>
        <table className="lg-table">
          <thead>
            <tr><th scope="col">What</th><th scope="col">On your phone</th><th scope="col">In the cloud</th></tr>
          </thead>
          <tbody>
            {KEPT.map((row) => (
              <tr key={row.what}>
                <th scope="row">{row.what}<span>{row.detail}</span></th>
                <td data-label="On your phone">{row.what === "Account" ? "A sign-in key, in secure storage" : row.what.startsWith("Questions") ? "Until you close the app" : "Yes"}</td>
                <td data-label="In the cloud">{row.cloud}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </>
    ),
  },
  {
    id: "on-your-phone",
    title: "On your phone",
    body: (
      <>
        <p>Finlio keeps your payments, goals and profile in its own files on your phone. It works from those, with or without a connection.</p>
        <p>If your phone backs up its apps, to iCloud or Google for example, Finlio’s files may be part of that backup. You control that in your phone’s settings.</p>
      </>
    ),
  },
  {
    id: "cloud",
    title: "The cloud copy",
    body: (
      <>
        <p>“Share data to cloud” in your profile is off until you turn it on. While it’s on, a copy of your payments, goals, budget, name and plan is kept in your account, so it comes back when you sign in on a new phone.</p>
        <ul>
          <li>Only your own account can open your copy through Finlio.</li>
          <li>Turning it off deletes the copy. Your email stays, so you can still sign in.</li>
          <li>Accounts and copies are kept for us by Supabase, the company whose database we use.</li>
        </ul>
        <p>The cloud isn’t open yet. Until it is, everything stays on your phone.</p>
      </>
    ),
  },
  {
    id: "chat",
    title: "Finlio Chat and other AI",
    body: (
      <>
        <p>Finlio Chat works out its answers on your phone. Your questions and payments aren’t sent to an AI company.</p>
        <p>Connecting ChatGPT, Claude, Gemini or Grok isn’t available yet. When it is, they’ll see your Finlio data only if you connect them yourself, and what they do with it will follow their own privacy rules.</p>
      </>
    ),
  },
  {
    id: "family",
    title: "Family plans",
    body: <p>On a Family plan, the others in it can see your name and how much you’ve spent this month. Join one only with people you’re happy to share that with.</p>,
  },
  {
    id: "website",
    title: "This website",
    body: (
      <>
        <p>This website doesn’t set cookies or use analytics. It remembers your answer to the cookie question in your browser.</p>
        <p>The dashboard keeps what you type or import in that browser too. It isn’t sent to us, so we can’t see it or bring it back. Clear everything in its Settings, or clear your browsing data, and it’s gone.</p>
        <p>The log in and join pages don’t send or save anything yet. Like any website, the computers that deliver it may briefly log your IP address and browser to keep it running.</p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who else sees it",
    body: (
      <>
        <p>We don’t sell your data or share it for ads. It’s passed on only:</p>
        <ul>
          <li>to companies that run parts of Finlio for us, such as Supabase, and only for that job;</li>
          <li>when the law makes us.</li>
        </ul>
      </>
    ),
  },
  {
    id: "your-choices",
    title: "Your choices",
    body: (
      <>
        <ul>
          <li><b>See and fix it.</b> Everything you’ve added is in the app, and you can delete any payment or goal.</li>
          <li><b>Take it with you.</b> Export your transactions between any two dates from your profile.</li>
          <li><b>Delete it.</b> “Clear all data” in your profile removes everything from your phone, and your cloud copy too if you have one.</li>
          <li><b>Close your account.</b> Ask us and we’ll delete your email and sign-in as well.</li>
        </ul>
        <p>The law where you live, such as India’s Digital Personal Data Protection Act, may give you more rights, including the right to complain to a regulator.</p>
      </>
    ),
  },
  {
    id: "safety",
    title: "Keeping it safe",
    body: <p>Your sign-in is kept in your phone’s secure storage, and what goes to the cloud is encrypted on the way. No service is perfectly safe, so lock your phone, and use a password you don’t use anywhere else.</p>,
  },
  {
    id: "children",
    title: "Children",
    body: <p>Finlio accounts are for people aged 18 and over. If you think a child has made one, tell us and we’ll delete it.</p>,
  },
  {
    id: "changes",
    title: "Changes to this page",
    body: <p>When we change what Finlio keeps or sends, we’ll change this page first. If it’s a big change, we’ll tell you in the app before it starts.</p>,
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <>
        <Contact about="your data" />
        <p>The rules for using Finlio are in the <Link href="/terms">Terms</Link>.</p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy" lead="What Finlio keeps, where it keeps it, and how to delete it." short={SHORT} sections={SECTIONS} />;
}
