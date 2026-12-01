"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { InkRule } from "@/components/ink-rule";
import { QuickJump } from "@/components/quick-jump";
import { useLocale } from "@/components/locale-provider";
import { getTopic } from "@/lib/catalogue";
import { messages } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { locale, setLocale } = useLocale();

  return (
    <header className="sticky top-0 z-30 border-b border-transparent bg-white">
      <div className="flex items-center gap-2 px-3 py-2 sm:gap-3 sm:px-4 sm:py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2 lg:hidden">
          <Mark />
          <span className="font-heading whitespace-nowrap text-lg leading-none font-medium tracking-tight">
            {messages.brand.name}
          </span>
        </Link>
        <HeaderTrail />
        <nav className="ml-auto flex shrink-0 flex-nowrap items-center justify-end gap-1">
          <QuickJump />
          <Link
            href="/solve"
            className="shrink-0 whitespace-nowrap rounded-lg px-1.5 py-1 text-xs font-semibold text-foreground hover:bg-muted sm:px-2.5 sm:py-2 sm:text-sm"
          >
            <span className="sm:hidden">✨ AI 解題</span>
            <span className="hidden sm:inline">✨ 貼上解題 JSON（AI 解題器）</span>
          </Link>
          <Link
            href="/aisolve.html"
            className="shrink-0 whitespace-nowrap rounded-lg px-1.5 py-1 text-xs font-semibold text-foreground hover:bg-muted sm:px-2.5 sm:py-2 sm:text-sm"
          >
            <span className="sm:hidden">AI 指引</span>
            <span className="hidden sm:inline">aisolve.html</span>
          </Link>
          <Link
            href="/papers"
            className="hidden shrink-0 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold text-foreground hover:bg-muted sm:inline"
          >
            {messages.nav.papers[locale]}
          </Link>
          <Link
            href="/topics"
            className="hidden shrink-0 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold text-foreground hover:bg-muted sm:inline"
          >
            {messages.nav.topics[locale]}
          </Link>
          <div role="group" aria-label={messages.locale.label[locale]} className="flex shrink-0 items-baseline gap-1.5 whitespace-nowrap text-xs sm:gap-2 sm:text-sm">
            <button
              type="button"
              aria-pressed={locale === "zh-HK"}
              data-testid="locale-zh"
              className={cn(locale === "zh-HK" ? "font-semibold text-primary underline decoration-primary/50 underline-offset-4" : "text-muted-foreground")}
              onClick={() => setLocale("zh-HK")}
            >
              {messages.locale.zh}
            </button>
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
  else if (pathname.startsWith("/methods")) label = messages.nav.methods[locale];
  else if (pathname.startsWith("/topics")) label = messages.nav.topics[locale];
  else if (pathname === "/papers") label = messages.nav.papers[locale];
  else if (paper) label = `${paper[1]} ${paper[2].toUpperCase()}`;
  return <p className="hidden min-w-0 truncate text-sm font-medium lg:block">{label}</p>;
}

function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="size-9 shrink-0 text-foreground" aria-hidden="true">
      <path d="M6 9.2c5-1.3 14-1.5 20.5.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6.4 16.2h14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6.6 23h8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="text-primary" />
    </svg>
  );
}
