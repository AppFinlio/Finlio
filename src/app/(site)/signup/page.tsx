import type { Metadata } from "next";
import { Auth } from "@/components/site/auth";

export const metadata: Metadata = {
  title: "Join for free — Finlio",
  description: "Create your Finlio account. Free to start, no card needed.",
};

export default function SignupPage() {
  return <Auth mode="signup" />;
}
