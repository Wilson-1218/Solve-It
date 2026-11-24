"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/components/locale-provider";
import { messages } from "@/lib/i18n/messages";

export function SiteHeader() {
  const { locale, setLocale } = useLocale();

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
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
          <Link
            href="/topics"
            className="rounded-lg px-2.5 py-2 text-sm font-semibold text-foreground hover:bg-muted"
          >
            {messages.nav.topics[locale]}
          </Link>
          <div
            role="group"
            aria-label={messages.locale.label[locale]}
            className="flex rounded-lg border border-border bg-card p-0.5"
          >
            <Button
              size="sm"
              variant={locale === "zh-HK" ? "default" : "ghost"}
              aria-pressed={locale === "zh-HK"}
              data-testid="locale-zh"
              onClick={() => setLocale("zh-HK")}
            >
              {messages.locale.zh}
            </Button>
            <Button
              size="sm"
              variant={locale === "en" ? "default" : "ghost"}
              aria-pressed={locale === "en"}
              data-testid="locale-en"
              onClick={() => setLocale("en")}
            >
              {messages.locale.en}
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}

function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="size-9 shrink-0" aria-hidden="true">
      <rect width="32" height="32" rx="8" className="fill-primary" />
      <path
        d="M8 23.5h16M8 16h11M8 8.5h6"
        fill="none"
        stroke="#f6f1e6"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
