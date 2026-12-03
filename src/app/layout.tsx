import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Newsreader } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { RevealObserver } from "@/components/Reveal";
import { Nav } from "@/components/outbound/Nav";
import { Footer } from "@/components/outbound/Footer";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/outbound.css";

/** Host Grotesk for UI and body, Newsreader for section headings. */
const host = localFont({
  src: [
    { path: "../fonts/HostGrotesk-Regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/HostGrotesk-Medium.ttf", weight: "500", style: "normal" },
    { path: "../fonts/HostGrotesk-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../fonts/HostGrotesk-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-host",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "Segoe UI", "sans-serif"],
});
const serif = Newsreader({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Reason · Stop guessing who to email", template: "%s · Reason" },
  description: "Find the prospects worth pursuing, understand why they're a fit, and turn that intelligence into relevant outreach.",
  // Concept product: keep it out of search results.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#fbfaf7" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${host.variable} ${serif.variable}`}>
      <head>
        {/* Reveal CSS only hides content once JS is known to be running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <MotionProvider>
          <div className="rs">
            <a href="#rs-main" className="rs-skip">
              Skip to content
            </a>
            <Nav />
            <main id="rs-main">{children}</main>
            <Footer />
          </div>
        </MotionProvider>
        <RevealObserver />
      </body>
    </html>
  );
}
