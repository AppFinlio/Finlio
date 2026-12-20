import type { Metadata } from "next";
import Link from "next/link";
import { Contact, LegalPage, type LegalSection } from "@/components/site/legal-page";
import { REFUND_DAYS } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy — Finlio",
  description: "How to cancel a Finlio plan, and when you get your money back.",
};

const SHORT = [
  { title: "Try it free first", text: "Pro and Family start with 7 free days. Cancel before they end and you pay nothing." },
  { title: "Cancel any time", text: "Your plan lasts until the end of the time you’ve paid for, and then it stops." },
  { title: `${REFUND_DAYS} days to change your mind`, text: `Ask within ${REFUND_DAYS} days of your first payment to us and you get all of it back. Apple and Google decide on theirs.` },
];

const SECTIONS: LegalSection[] = [
  {
    id: "what-it-covers",
    title: "What this covers",
    body: <p>Finlio’s paid plans, Pro and Family, monthly or yearly. Paid plans aren’t on sale yet, so this is how it will work when they are. The free plan costs nothing, so there’s nothing to cancel.</p>,
  },
  {
    id: "trial",
    title: "The free trial",
    body: <p>You get 7 days free when you start Pro or Family. If you cancel before they end, you aren’t charged. If you don’t, your plan starts and the first payment is taken.</p>,
  },
  {
    id: "how-to-cancel",
    title: "How to cancel",
    body: (
      <>
        <p>Cancel where you bought the plan:</p>
        <ul>
          <li><b>On iPhone:</b> open Settings, tap your name, then Subscriptions, and choose Finlio.</li>
          <li><b>On Android:</b> open Google Play, tap your picture, then Payments &amp; subscriptions, and choose Finlio.</li>
          <li><b>From Finlio directly:</b> open your profile in the app and cancel there.</li>
        </ul>
        <p>Apple asks you to cancel at least a day before a plan renews or a trial ends. Deleting the app doesn’t cancel your plan.</p>
      </>
    ),
  },
  {
    id: "after-you-cancel",
    title: "After you cancel",
    body: (
      <>
        <p>You keep your plan until the end of the month or year you’ve paid for. After that you move to the free plan and aren’t charged again.</p>
        <p>Your payments and goals stay where they are. Cancelling doesn’t delete anything.</p>
      </>
    ),
  },
  {
    id: "refunds",
    title: "When you get a refund",
    body: (
      <>
        <p>If you paid Finlio directly, you get back:</p>
        <ul>
          <li><b>Your first payment:</b> all of it back, if you ask within {REFUND_DAYS} days.</li>
          <li><b>Charged by mistake, or twice:</b> all of the wrong charge back, whenever you notice.</li>
          <li><b>Something we broke:</b> if a paid feature doesn’t work and we can’t fix it, we’ll refund the time you couldn’t use it.</li>
        </ul>
        <p>Otherwise we don’t refund part of a month or year that’s already started, including renewals. If you have a good reason, ask anyway.</p>
      </>
    ),
  },
  {
    id: "app-stores",
    title: "App Store and Google Play",
    body: (
      <>
        <p>When you pay through Apple or Google, they hold the payment and decide on refunds. We can’t send that money back ourselves.</p>
        <ul>
          <li><b>Apple:</b> ask at <a href="https://reportaproblem.apple.com" target="_blank" rel="noreferrer">reportaproblem.apple.com</a>.</li>
          <li><b>Google:</b> ask from your order in <a href="https://play.google.com/store/account/orderhistory" target="_blank" rel="noreferrer">Google Play</a>.</li>
        </ul>
        <p>If they say no and you think our rules above cover you, write to us and we’ll help.</p>
      </>
    ),
  },
  {
    id: "how-to-ask",
    title: "How to ask us",
    body: (
      <>
        <p>If you paid Finlio directly, tell us the email on your account, the date you paid, and what went wrong. Please don’t send your card or bank details.</p>
        <p>The money goes back the way you paid. Banks usually take 5 to 10 working days to show it.</p>
      </>
    ),
  },
  {
    id: "family",
    title: "Family plans",
    body: <p>Only the person who pays for a Family plan can cancel it or ask for a refund. When it ends, everyone in it moves to the free plan and keeps their own data.</p>,
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: <p>If we change this policy, the version from the day you paid still counts for that payment. Nothing here takes away a refund the law gives you.</p>,
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <>
        <Contact about="a refund" />
        <p>The other rules for using Finlio are in the <Link href="/terms">Terms</Link>.</p>
      </>
    ),
  },
];

export default function RefundsPage() {
  return (
    <LegalPage
      title="Refund & Cancellation Policy"
      lead="How to cancel a Finlio plan, and when you get your money back."
      short={SHORT}
      sections={SECTIONS}
    />
  );
}
