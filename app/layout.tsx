import type { Metadata } from "next";
import "@fontsource/noto-sans-hk/latin-400.css";
import "@fontsource/noto-sans-hk/latin-500.css";
import "@fontsource/noto-sans-hk/latin-600.css";
import "@fontsource/noto-sans-hk/chinese-hongkong-400.css";
import "@fontsource/noto-sans-hk/chinese-hongkong-500.css";
import "@fontsource/noto-sans-hk/chinese-hongkong-600.css";
import "@fontsource/newsreader/latin-500.css";
import "@fontsource/newsreader/latin-600.css";
import "katex/dist/katex.min.css";
import "./globals.css";
import { LocaleProvider } from "@/components/locale-provider";
import { SequenceProvider } from "@/components/sequence-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SidebarRoot, SiteSidebar } from "@/components/site-sidebar";

export const metadata: Metadata = {
  title: {
    default: "Solve It｜解題坊",
    template: "%s｜Solve It",
  },
  description:
    "解題坊。香港中學文憑數學必修部分的逐步教學。Solve It walks through Compulsory Part mathematics one step at a time.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-HK" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0" xmlns="http://www.w3.org/2000/svg">
          <filter id="ink-wobble" x="-15%" y="-20%" width="130%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="4" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.35" />
          </filter>
          <filter id="pencil" x="-8%" y="-8%" width="116%" height="116%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="2" result="grain" />
            <feDisplacementMap in="SourceGraphic" in2="grain" scale="0.85" />
          </filter>
        </svg>
        <LocaleProvider>
          <SequenceProvider>
            <SidebarRoot>
              <SiteHeader />
              <SiteSidebar />
              <div className="flex min-w-0 flex-1 flex-col">
                <main className="mx-auto w-full max-w-6xl flex-1">{children}</main>
                <SiteFooter />
              </div>
            </SidebarRoot>
          </SequenceProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
