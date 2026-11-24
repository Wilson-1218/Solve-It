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

export const metadata: Metadata = {
  title: {
    default: "Solve It｜逐步教學數學",
    template: "%s｜Solve It",
  },
  description:
    "香港中學文憑數學必修部分的逐步教學。Solve It walks through Compulsory Part mathematics one step at a time.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-HK" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <LocaleProvider>
          <SequenceProvider>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </SequenceProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
