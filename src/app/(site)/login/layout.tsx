import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log in — Finlio",
  description: "Log in to see where your money goes.",
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
