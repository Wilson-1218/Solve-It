"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { InkRule } from "@/components/ink-rule";
import { QuickJump } from "@/components/quick-jump";
import { SidebarToggle } from "@/components/site-sidebar";
import { useLocale } from "@/components/locale-provider";
import { getTopic } from "@/lib/catalogue";
import { messages } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { locale, setLocale } = useLocale();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-transparent bg-white">
      <div className="flex items-center gap-2 px-3 py-2 sm:gap-3 sm:px-4 sm:py-3">
        <SidebarToggle />
        <Link href="/" className="flex shrink-0 items-center gap-2 lg:hidden">
          <Mark />
          <span className="font-heading whitespace-nowrap text-base leading-none font-medium tracking-tight sm:text-lg">
            {messages.brand.name}
          </span>
        </Link>
        <HeaderTrail />
        <nav className="ml-auto flex shrink-0 flex-nowrap items-center justify-end gap-1">
          <QuickJump />
          <Link
            href="/lab"
            className={cn(
              "shrink-0 whitespace-nowrap rounded-lg px-1 py-1 text-[11px] font-semibold hover:bg-muted sm:px-2.5 sm:py-2 sm:text-sm",
              pathname.startsWith("/lab") ? "bg-accent text-primary" : "text-foreground",
            )}
          >
            <span className="sm:hidden">{locale === "zh-HK" ? "實驗" : "Lab"}</span>
            <span className="hidden sm:inline">{locale === "zh-HK" ? "教學實驗" : "Lab"}</span>
          </Link>
          <Link
            href="/solve"
            className="shrink-0 whitespace-nowrap rounded-lg px-1 py-1 text-[11px] font-semibold text-foreground hover:bg-muted sm:px-2.5 sm:py-2 sm:text-sm"
          >
            <span className="sm:hidden">{locale === "zh-HK" ? "解題" : "Solver"}</span>
            <span className="hidden sm:inline">{locale === "zh-HK" ? "AI 解題器" : "AI Solver"}</span>
          </Link>
          <Link
            href="/papers"
            className="shrink-0 whitespace-nowrap rounded-lg px-1 py-1 text-[11px] font-semibold text-foreground hover:bg-muted sm:px-2.5 sm:py-2 sm:text-sm"
          >
            {messages.nav.papers[locale]}
          </Link>
          <Link
            href="/topics"
            className="shrink-0 whitespace-nowrap rounded-lg px-1 py-1 text-[11px] font-semibold text-foreground hover:bg-muted sm:px-2.5 sm:py-2 sm:text-sm"
          >
            {messages.nav.topics[locale]}
          </Link>
          <div role="group" aria-label={messages.locale.label[locale]} className="flex shrink-0 items-baseline gap-1 whitespace-nowrap text-[11px] sm:gap-2 sm:text-sm">
            <button
              type="button"
              aria-pressed={locale === "zh-HK"}
              data-testid="locale-zh"
              className={cn(locale === "zh-HK" ? "font-semibold text-primary underline decoration-primary/50 underline-offset-4" : "text-muted-foreground")}
              onClick={() => setLocale("zh-HK")}
            >
              {messages.locale.zh}
            </button>
            <span className="text-muted-foreground" aria-hidden="true">|</span>
            <button
              type="button"
              aria-pressed={locale === "en"}
              data-testid="locale-en"
              className={cn(locale === "en" ? "font-semibold text-primary underline decoration-primary/50 underline-offset-4" : "text-muted-foreground")}
              onClick={() => setLocale("en")}
            >
              {messages.locale.en}
            </button>
          </div>
        </nav>
      </div>
      <InkRule />
    </header>
  );
}

function HeaderTrail() {
  const pathname = usePathname();
  const { locale } = useLocale();
  const topicId = pathname.match(/^\/topics\/([^/]+)/)?.[1];
  const topic = topicId ? getTopic(topicId) : undefined;
  const paper = pathname.match(/^\/papers\/(\d+)\/(p[12])/);
  let label = messages.nav.home[locale];
  if (topic) label = `${String(topic.officialUnitNumber).padStart(2, "0")} ${topic.name[locale]}`;
  else if (pathname.startsWith("/lab")) label = messages.nav.lab[locale];
  else if (pathname.startsWith("/methods")) label = messages.nav.methods[locale];
  else if (pathname.startsWith("/topics")) label = messages.nav.topics[locale];
  else if (pathname === "/papers") label = messages.nav.papers[locale];
  else if (paper) label = `${paper[1]} ${paper[2].toUpperCase()}`;
  return <p className="hidden min-w-0 truncate text-sm font-medium lg:block">{label}</p>;
}

function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="size-7 shrink-0 text-foreground sm:size-9" aria-hidden="true">
      <path d="M6 9.2c5-1.3 14-1.5 20.5.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6.4 16.2h14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6.6 23h8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="text-primary" />
    </svg>
  );
}
