import type { Metadata } from "next";
import { Agents } from "@/components/site/agents";
import { McpIntro } from "@/components/site/mcp-intro";

export const metadata: Metadata = {
  title: "MCP — Finlio",
  description: "Connect Finlio to ChatGPT, Claude, Gemini, and Grok.",
};

export default function McpPage() {
  return (
    <>
      <McpIntro />
      <Agents />
    </>
  );
}
