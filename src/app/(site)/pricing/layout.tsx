import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing — Finlio",
  description: "Free, Pro, and Family. MCP for ChatGPT, Claude, Gemini, and Grok is on Pro and Family.",
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
