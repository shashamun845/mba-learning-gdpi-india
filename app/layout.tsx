import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Mukta, Rozha_One } from "next/font/google";
import { Header } from "@/components/header";
import { NewsPanel } from "@/components/news-panel";
import { VisitorCount } from "@/components/visitor-count";
import { SITE } from "@/lib/site";
import { STATES } from "@/data/states";
import "./globals.css";

const mukta = Mukta({ variable: "--font-mukta", subsets: ["latin", "devanagari"], weight: ["400", "500", "700"] });
const rozha = Rozha_One({ variable: "--font-rozha", subsets: ["latin", "devanagari"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title: { default: `${SITE.name}: ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  authors: [{ name: SITE.author, url: SITE.linkedin }],
  openGraph: { title: `${SITE.name}: ${SITE.tagline}`, description: SITE.description, type: "website" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

const themeScript = `try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${mukta.variable} ${rozha.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-paper focus:p-3">Skip to content</a>
        <Header states={STATES.map(({ slug, name, capital }) => ({ slug, name, capital }))} />
        <div className="mx-auto grid max-w-[1560px] gap-8 px-4 py-6 sm:px-6 xl:grid-cols-[minmax(0,1fr)_330px]">
          <main id="main" className="min-w-0">{children}</main>
          <aside id="news" aria-label="Today's news" className="min-w-0 scroll-mt-24">
            <NewsPanel />
          </aside>
        </div>
        <footer className="border-t border-line bg-paper">
          <div className="mx-auto flex max-w-[1560px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-6 sm:px-6">
            <p>
              Made by <a className="font-bold text-link underline underline-offset-4" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">Shashwat Mundada</a>
            </p>
            <VisitorCount />
            <p className="flex flex-wrap gap-x-6 gap-y-2">
              <a className="text-link underline underline-offset-4" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="text-link underline underline-offset-4" href={SITE.repo} target="_blank" rel="noopener noreferrer">Source code on GitHub</a>
            </p>
            <p className="w-full text-sm text-muted">Free and open source, made for interview prep. Map shapes are simplified. Check important facts against the linked sources before you quote them.</p>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
