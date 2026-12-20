import { Faq } from "@/components/ui/faq";
import { FinlioMark } from "./logo";

export function McpIntro() {
  return (
    <>
      <header className="page-hero">
        <h1 className="lede" style={{ maxWidth: 760 }}>
          Connect Finlio to the agents you already use.
        </h1>
        <p className="copy">
          ChatGPT, Claude, Gemini, and Grok can read the ledger you choose to share — spending, goals, and statements — without a pasted export.
        </p>
      </header>
      <div className="faq-wrap">
        <h2>How it fits</h2>
        <Faq
          accent="#0a0a0a"
          avatar={<FinlioMark size={22} />}
          items={[
            {
              id: "who",
              question: "Which agents?",
              answer: "ChatGPT, Claude, Gemini, and Grok. Pick one in the panel and ask about the month.",
            },
            {
              id: "what",
              question: "What can they see?",
              answer: "The household ledger you connect: payments, what’s left, goals, and statements. Nothing is invented on this page — the library starts empty.",
            },
            {
              id: "plan",
              question: "Which plan?",
              answer: "MCP is part of Pro and Family. Free keeps the library and the chat inside Finlio.",
            },
          ]}
        />
      </div>
    </>
  );
}
