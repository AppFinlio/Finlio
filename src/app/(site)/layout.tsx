import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CookieBar } from "@/components/site/cookie";
import { Footer } from "@/components/site/footer";
import { Nav } from "@/components/site/nav";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import "./globals.css";
import "./site.css";
import "./mk.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Finlio — Talk to your money",
  description:
    "Finlio reads every payment, keeps one honest number for the month, and speaks up before you overspend. Works with ChatGPT, Claude, Gemini, and Grok.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <div className="sheet">
          <Nav />
          <main className="band">{children}</main>
        </div>
        <Footer />
        <CookieBar />
        <SmoothScroll />
      </body>
    </html>
  );
}
