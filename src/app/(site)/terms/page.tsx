import type { Metadata } from "next";
import Link from "next/link";
import { Contact, LegalPage, type LegalSection } from "@/components/site/legal-page";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms — Finlio",
  description: "The rules for using Finlio, in plain words.",
};

const SHORT = [
  { title: "Finlio helps you keep track", text: "It isn’t a bank or a financial adviser. It never moves your money, and the decisions are yours." },
  { title: "What you add is yours", text: "Your payments and goals belong to you. Take them out or delete them whenever you like." },
  { title: "No surprise charges", text: "You see the price before you pay, and you can cancel any time." },
];

const SECTIONS: LegalSection[] = [
  {
    id: "agreeing",
    title: "Agreeing to these terms",
    body: (
      <p>By making an account or using the Finlio app or website, you agree to these terms. If you don’t agree, please don’t use Finlio. You need to be 18 or over to have an account.</p>
    ),
  },
  {
    id: "what-finlio-is",
    title: "What Finlio is, and isn’t",
    body: (
      <>
        <p>Finlio helps you write down what you spend, set a budget, save for goals and ask about your month.</p>
        <ul>
          <li>It isn’t a bank, a wallet or a payment app. It can’t hold or move your money.</li>
          <li>It doesn’t give financial, tax or investment advice.</li>
          <li>Its totals, forecasts and chat answers come from what you’ve added. They can be wrong or incomplete, so check before you decide anything important.</li>
        </ul>
      </>
    ),
  },
  {
    id: "your-account",
    title: "Your account",
    body: <p>Use an email that’s yours, and keep your password to yourself. You’re responsible for what happens in your account, so tell us quickly if you think someone else has got in.</p>,
  },
  {
    id: "your-data",
    title: "Your data",
    body: (
      <p>What you put into Finlio stays yours. You let us store and use it only to run Finlio for you. <Link href="/privacy">Privacy</Link> explains what’s kept, where, and how to delete it.</p>
    ),
  },
  {
    id: "plans",
    title: "Paid plans",
    body: (
      <>
        <p>Finlio is free to start. Paid plans aren’t on sale yet. When they are:</p>
        <ul>
          <li>You’ll see the price, and whether it’s monthly or yearly, before you pay.</li>
          <li>Pro and Family start with 7 free days. Cancel before they end and you pay nothing.</li>
          <li>After that a plan renews until you cancel it. Once cancelled, it lasts until the end of the time you’ve paid for.</li>
          <li>If you buy through the App Store or Google Play, their rules for payments and refunds apply too.</li>
          <li>We’ll tell you before a price goes up, so you can cancel first.</li>
        </ul>
        <p>How to cancel, and when you get your money back, is in the <Link href="/refunds">Refund &amp; Cancellation Policy</Link>. Nothing here takes away a refund the law gives you.</p>
      </>
    ),
  },
  {
    id: "family",
    title: "Family plans",
    body: <p>The person who buys a Family plan pays for it and chooses who’s in it. Each person has to agree to join, and anyone can leave.</p>,
  },
  {
    id: "fair-use",
    title: "Fair use",
    body: (
      <>
        <p>Please don’t:</p>
        <ul>
          <li>break the law with Finlio, or use it to harm or track someone;</li>
          <li>try to get into other people’s accounts or data;</li>
          <li>overload Finlio, or look for ways around its security;</li>
          <li>copy or resell the app.</li>
        </ul>
      </>
    ),
  },
  {
    id: "other-services",
    title: "Other services",
    body: <p>If you connect Finlio to something else, such as an AI assistant, that company’s own terms cover its side. We’re not responsible for what it does.</p>,
  },
  {
    id: "copyright",
    title: "Copyright and names",
    body: <p>The Finlio name, logo, Clover, the design and the code belong to Finlio. ChatGPT, Claude, Gemini, Grok and the shops shown in the app are names of other companies. Showing them doesn’t mean they run or recommend Finlio.</p>,
  },
  {
    id: "ending",
    title: "Stopping",
    body: <p>You can stop using Finlio whenever you like. We may close an account that breaks these terms. If we ever close Finlio, we’ll tell you in good time so you can export your data.</p>,
  },
  {
    id: "responsibility",
    title: "If something goes wrong",
    body: (
      <>
        <p>We work to keep Finlio running and right, but we can’t promise it will always be available or free of mistakes.</p>
        <p>As far as the law allows, we’re not responsible for money lost through decisions you make using Finlio, or for data lost from your phone. Nothing here limits what the law says can’t be limited.</p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: <p>We may change these terms as Finlio grows. If a change matters to you, we’ll tell you in the app before it starts. Carrying on after that means you accept it.</p>,
  },
  {
    id: "law",
    title: "The law",
    body: (
      <p>The laws of India apply to these terms.{LEGAL.courts ? ` If we can’t settle something between us, the courts of ${LEGAL.courts} will decide.` : ""} You keep any rights that the law where you live gives you.</p>
    ),
  },
  { id: "contact", title: "Contact", body: <Contact about="these terms" /> },
];

export default function TermsPage() {
  return <LegalPage title="Terms" lead="The rules for using Finlio, in plain words." short={SHORT} sections={SECTIONS} />;
}
