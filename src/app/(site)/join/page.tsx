import type { Metadata } from "next";
import { Clover } from "@/components/site/clover";
import { JoinForm } from "@/components/site/join-form";

export const metadata: Metadata = {
  title: "Join our team — Finlio",
  description: "Help build Finlio: the app, the dashboard and the chat that joins them.",
};

const WORK = [
  { title: "The app", text: "Where people write down what they spend, on iPhone and Android." },
  { title: "The dashboard", text: "The whole month on a big screen. There’s a preview, and plenty still to build." },
  { title: "Finlio Chat", text: "Plain answers about your own money." },
];

export default function JoinPage() {
  return (
    <div className="jn">
      <div className="jn-intro">
        <Clover size={92} />
        <h1>Join our team</h1>
        <p>Money apps can make people feel judged. We’re building one that feels like a friend who’s good with numbers.</p>
        <dl>
          {WORK.map((item) => (
            <div key={item.title}>
              <dt>{item.title}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <JoinForm />
    </div>
  );
}
