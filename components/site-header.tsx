"use client";

import Link from "next/link";
import { InkRule } from "@/components/ink-rule";
import { QuickJump } from "@/components/quick-jump";
import { useLocale } from "@/components/locale-provider";
import { messages } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { locale, setLocale } = useLocale();

  return (
    <header className="sticky top-0 z-30 bg-background/95">
      <div className="flex items-center gap-3 px-4 py-3">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Mark />
          <span className="min-w-0">
            <span className="font-heading block text-[1.35rem] leading-none font-medium tracking-tight">
              {messages.brand.name}
            </span>
            <span className="mt-1 block truncate text-xs text-muted-foreground">
              {messages.brand.subtitle[locale]}
            </span>
          </span>
        </Link>
        <nav className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <QuickJump />
          <Link
            href="/topics"
            className="rounded-lg px-2.5 py-2 text-sm font-semibold text-foreground hover:bg-muted"
          >
            {messages.nav.topics[locale]}
          </Link>
          <div role="group" aria-label={messages.locale.label[locale]} className="flex items-baseline gap-2 text-sm">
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

function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="size-9 shrink-0 text-foreground" aria-hidden="true">
      <path d="M6 9.2c5-1.3 14-1.5 20.5.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6.4 16.2h14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6.6 23h8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="text-primary" />
    </svg>
  );
}
