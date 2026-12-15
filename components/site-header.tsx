"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Play } from "lucide-react";
import { QuickJump } from "@/components/quick-jump";
import { SidebarToggle } from "@/components/site-sidebar";
import { useLocale } from "@/components/locale-provider";
import { getTopic } from "@/lib/catalogue";
import { messages } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { locale, studyLangMode, setStudyLangMode } = useLocale();
  const pathname = usePathname();
  const isLab = pathname.startsWith("/lab");
  const isPlay = pathname.startsWith("/play");
  const isCompactStage = isLab || isPlay;

  return (
    <header
      data-site-header="true"
      data-theme={isPlay ? "dark" : "light"}
      className={cn(
        "sticky top-0 z-40 shrink-0 border-b transition-colors",
        isPlay
          ? "border-slate-800/90 bg-slate-950 text-slate-200"
          : "border-border/80 bg-white",
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-center gap-x-2 gap-y-1 px-3 sm:gap-x-3 sm:px-4",
          isCompactStage ? "py-1 sm:py-1" : "py-2 sm:py-2.5",
        )}
      >
        <div className="order-1 flex min-w-0 items-center gap-2 sm:gap-3">
          <SidebarToggle dark={isPlay} />
          <Link href="/" className={cn("flex shrink-0 items-center gap-2 lg:hidden", isPlay && "hidden sm:flex")}>
            <Mark dark={isPlay} />
            <span
              className={cn(
                "font-heading whitespace-nowrap text-base leading-none font-medium tracking-tight sm:text-lg",
                isPlay && "text-slate-100",
              )}
            >
              {messages.brand.name}
            </span>
          </Link>
          <HeaderTrail dark={isPlay} />
        </div>
        <div
          id="site-header-drawer-slot"
          className="order-3 flex basis-full items-center justify-center max-md:empty:hidden md:order-2 md:min-w-0 md:flex-1 md:basis-auto md:px-2"
        />
        <nav className="order-2 ml-auto flex shrink-0 flex-nowrap items-center justify-end gap-1 md:order-3 md:ml-0">
          <QuickJump dark={isPlay} />
          <Link
            href="/play"
            data-testid="nav-play"
            className={cn(
              "inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-1.5 text-[11px] font-semibold transition-colors sm:px-2.5 sm:text-sm",
              isCompactStage ? "py-1 sm:py-1" : "py-1 sm:py-2",
              isPlay
                ? "bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/40"
                : "bg-amber-50 text-amber-900 ring-1 ring-amber-300/70 hover:bg-amber-100",
            )}
          >
            <Play className="size-2.5 fill-current sm:size-3" aria-hidden="true" />
            <span className="sm:hidden">{locale === "zh-HK" ? "動畫" : "Play"}</span>
            <span className="hidden sm:inline">
              {locale === "zh-HK" ? "動畫精講" : "Animated"}
            </span>
          </Link>
          <Link
            href="/lab"
            className={cn(
              "shrink-0 whitespace-nowrap rounded-lg px-1 text-[11px] font-semibold transition-colors sm:px-2.5 sm:text-sm",
              isCompactStage ? "py-1 sm:py-1" : "py-1 sm:py-2",
              isPlay
                ? "text-slate-300 hover:bg-slate-800 hover:text-white"
                : pathname.startsWith("/lab")
                  ? "bg-accent text-primary hover:bg-muted"
                  : "text-foreground hover:bg-muted",
            )}
          >
            <span className="sm:hidden">{locale === "zh-HK" ? "圖文" : "Guided"}</span>
            <span className="hidden sm:inline">{locale === "zh-HK" ? "互動精講" : "Guided"}</span>
          </Link>
          <Link
            href="/papers"
            prefetch={false}
            className={cn(
              "shrink-0 whitespace-nowrap rounded-lg px-1 text-[11px] font-semibold transition-colors sm:px-2.5 sm:text-sm",
              isCompactStage ? "py-1 sm:py-1" : "py-1 sm:py-2",
              isPlay
                ? "text-slate-300 hover:bg-slate-800 hover:text-white"
                : "text-foreground hover:bg-muted",
            )}
          >
            {messages.nav.papers[locale]}
          </Link>
          <Link
            href="/topics"
            className={cn(
              "shrink-0 whitespace-nowrap rounded-lg px-1 text-[11px] font-semibold transition-colors sm:px-2.5 sm:text-sm",
              isCompactStage ? "py-1 sm:py-1" : "py-1 sm:py-2",
              isPlay
                ? "text-slate-300 hover:bg-slate-800 hover:text-white"
                : "text-foreground hover:bg-muted",
            )}
          >
            {messages.nav.topics[locale]}
          </Link>
          <div role="group" aria-label={messages.locale.label[locale]} className="flex shrink-0 items-baseline gap-1 whitespace-nowrap text-[11px] sm:gap-1.5 sm:text-sm">
            <button
              type="button"
              aria-pressed={studyLangMode === "zh"}
              data-testid="locale-zh"
              className={cn(
                studyLangMode === "zh"
                  ? isPlay
                    ? "font-semibold text-amber-300 underline decoration-amber-300/60 underline-offset-4"
                    : "font-semibold text-primary underline decoration-primary/50 underline-offset-4"
                  : isPlay
                    ? "text-slate-400 hover:text-slate-100"
                    : "text-muted-foreground hover:text-foreground",
              )}
              onClick={() => setStudyLangMode("zh")}
            >
              {messages.locale.zh}
            </button>
            <span className={isPlay ? "text-slate-600" : "text-muted-foreground"} aria-hidden="true">|</span>
            <button
              type="button"
              aria-pressed={studyLangMode === "en-q-zh-exp"}
              data-testid="locale-en-q-zh-exp"
              title={locale === "zh-HK" ? "英文題目 ＋ 中文解釋" : "English Question + Chinese Explanation"}
              className={cn(
                studyLangMode === "en-q-zh-exp"
                  ? isPlay
                    ? "font-semibold text-amber-300 underline decoration-amber-300/60 underline-offset-4"
                    : "font-semibold text-primary underline decoration-primary/50 underline-offset-4"
                  : isPlay
                    ? "text-slate-400 hover:text-slate-100"
                    : "text-muted-foreground hover:text-foreground",
              )}
              onClick={() => setStudyLangMode("en-q-zh-exp")}
            >
              <span className="sm:hidden">{messages.locale.enQZhExpShort}</span>
              <span className="hidden sm:inline">{messages.locale.enQZhExp}</span>
            </button>
            <span className={isPlay ? "text-slate-600" : "text-muted-foreground"} aria-hidden="true">|</span>
            <button
              type="button"
              aria-pressed={studyLangMode === "en"}
              data-testid="locale-en"
              className={cn(
                studyLangMode === "en"
                  ? isPlay
                    ? "font-semibold text-amber-300 underline decoration-amber-300/60 underline-offset-4"
                    : "font-semibold text-primary underline decoration-primary/50 underline-offset-4"
                  : isPlay
                    ? "text-slate-400 hover:text-slate-100"
                    : "text-muted-foreground hover:text-foreground",
              )}
              onClick={() => setStudyLangMode("en")}
            >
              {messages.locale.en}
            </button>
          </div>
          {isLab ? (
            <button
              type="button"
              data-testid="lab-tour-replay"
              onClick={() => window.dispatchEvent(new CustomEvent("solveit:start-lab-tour"))}
              title={
                studyLangMode === "en"
                  ? "Show 4-step guided stage walkthrough"
                  : "重播 4 步實景功能導覽"
              }
              className="ml-1 shrink-0 whitespace-nowrap rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-600 transition-colors hover:border-amber-300 hover:bg-amber-50 hover:text-amber-900"
            >
              {studyLangMode === "en" ? "? Guide" : "? 導覽"}
            </button>
          ) : null}
        </nav>
      </div>
    </header>
  );
}

function HeaderTrail({ dark = false }: { dark?: boolean }) {
  const pathname = usePathname();
  const { locale } = useLocale();
  const topicId = pathname.match(/^\/topics\/([^/]+)/)?.[1];
  const topic = topicId ? getTopic(topicId) : undefined;
  const paper = pathname.match(/^\/papers\/(\d+)\/(p[12])/);
  let label = messages.nav.home[locale];
  if (topic) label = `${String(topic.officialUnitNumber).padStart(2, "0")} ${topic.name[locale]}`;
  else if (pathname.startsWith("/play")) label = messages.nav.play[locale];
  else if (pathname.startsWith("/lab")) label = messages.nav.lab[locale];
  else if (pathname.startsWith("/methods")) label = messages.nav.methods[locale];
  else if (pathname.startsWith("/topics")) label = messages.nav.topics[locale];
  else if (pathname === "/papers") label = messages.nav.papers[locale];
  else if (paper) label = `${paper[1]} ${paper[2].toUpperCase()}`;
  return (
    <p className={cn("hidden min-w-0 truncate text-sm font-medium lg:block", dark && "text-slate-300")}>
      {label}
    </p>
  );
}

function Mark({ dark = false }: { dark?: boolean }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("size-7 shrink-0 sm:size-9", dark ? "text-slate-100" : "text-foreground")}
      aria-hidden="true"
    >
      <path d="M6 9.2c5-1.3 14-1.5 20.5.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6.4 16.2h14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M6.6 23h8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        className={dark ? "text-amber-400" : "text-primary"}
      />
    </svg>
  );
}
