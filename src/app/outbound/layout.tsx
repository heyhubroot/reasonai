import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import { Nav } from "@/components/outbound/Nav";
import { Footer } from "@/components/outbound/Footer";
import "@/styles/outbound.css";

/** Serif for section headings; the hero and UI use the site's own Host Grotesk. */
const serif = Newsreader({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "Reason · Stop guessing who to email" },
  description: "Find the prospects worth pursuing, understand why they're a fit, and turn that intelligence into relevant outreach.",
  // Concept product shown as portfolio work: keep it out of search results.
  robots: { index: false, follow: false },
};

export default function OutboundLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`rs ${serif.variable}`}>
      <a href="#rs-main" className="rs-skip">
        Skip to content
      </a>
      <Nav />
      <main id="rs-main">{children}</main>
      <Footer />
    </div>
  );
}
