"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/components/locale-provider";
import {
  compulsoryTopics,
  getTopic,
  juniorTopics,
  strands,
  subjects,
} from "@/lib/catalogue";
import { messages } from "@/lib/i18n/messages";
import dseCounts from "@/lib/catalogue/dse-topic-counts.json";
import { cn } from "@/lib/utils";

const DrawerContext = createContext<{ open: boolean; setOpen: (next: boolean) => void } | null>(null);

export function SidebarRoot({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return <DrawerContext.Provider value={{ open, setOpen }}>{children}</DrawerContext.Provider>;
}

export function SidebarToggle() {
  const drawer = useContext(DrawerContext);
  return (
    <button
      type="button"
      className="shrink-0 whitespace-nowrap rounded-lg px-1 py-1 text-[11px] font-semibold text-foreground hover:bg-muted sm:px-2.5 sm:py-2 sm:text-sm"
      onClick={() => drawer?.setOpen(!drawer.open)}
    >
      ☰ 課題
    </button>
  );
}

export function SiteSidebar() {
  const drawer = useContext(DrawerContext);
  const open = drawer?.open ?? false;
  const setOpen = drawer?.setOpen ?? (() => {});
  const pathname = usePathname();
  const { locale } = useLocale();
  const [refined, setRefined] = useState<Record<string, number>>({});
  useEffect(() => {
    let live = true;
    fetch("/api/approved")
      .then((response) => response.json())
      .then((body) => {
        if (!live) return;
        const next: Record<string, number> = {};
        for (const question of body.questions || []) {
          if (!question.isRefined) continue;
          const ids = new Set<string>([question.topics?.primaryTopic, ...(question.topics?.topicIds || [])].filter(Boolean));
          for (const id of ids) {
            const site = id.startsWith("jr-") ? `j-${id.slice(3)}` : id;
            next[site] = (next[site] || 0) + 1;
          }
        }
        setRefined(next);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  const copy = messages.sidebar;
  const currentTopicId = pathname.match(/^\/topics\/([^/]+)/)?.[1];

  useEffect(() => {
    if (!currentTopicId) return;
    const node = document.getElementById(`side-cat-${currentTopicId}`);
    node?.scrollIntoView({ block: "nearest" });
  }, [currentTopicId]);

  const panel = (
    <nav aria-label={copy.label[locale]} className="flex flex-col gap-5 bg-white px-3 py-4 text-sm">
      <Link href="/" className="px-2">
        <span className="font-heading block text-xl leading-none font-medium">{messages.brand.name}</span>
        <span className="mt-1 block text-xs text-muted-foreground">{messages.brand.subtitle[locale]}</span>
      </Link>
      <Section title={copy.compulsory[locale]} open>
        {strands.map((strand) => {
          const topics = compulsoryTopics.filter((topic) => topic.strandId === strand.id);
          const contains = topics.some((topic) => topic.id === currentTopicId);
          return (
            <details key={strand.id} open={contains || (!currentTopicId && strand.id === "number-algebra")} className="mt-1">
              <summary className="cursor-pointer px-2 py-1 text-xs text-muted-foreground">{strand.name[locale]}</summary>
              {topics.map((topic) => (
                <TopicLink
                  key={topic.id}
                  topicId={topic.id}
                  anchor
                  current={topic.id === currentTopicId}
                  locale={locale}
                  refined={refined[topic.id] || 0}
                  onPick={() => setOpen(false)}
                />
              ))}
            </details>
          );
        })}
      </Section>

      <Section title={copy.junior[locale]} open={currentTopicId?.startsWith("j-") ?? false}>
        {juniorTopics.map((topic) => (
          <TopicLink key={topic.id} topicId={topic.id} anchor current={topic.id === currentTopicId} locale={locale} refined={refined[topic.id] || 0} onPick={() => setOpen(false)} />
        ))}
      </Section>

      <Section title={copy.extended[locale]} open={pathname.startsWith("/subjects/math-m")}>
        {subjects
          .filter((subject) => subject.id === "math-m1" || subject.id === "math-m2")
          .map((subject) => {
            const href = `/subjects/${subject.id}`;
            const current = pathname === href;
            return (
              <Link
                key={subject.id}
                href={href}
                aria-current={current ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "block rounded-md px-2 py-1.5",
                  current ? "bg-accent font-semibold text-primary" : "hover:bg-muted",
                )}
              >
                {subject.shortName[locale]}
                <span className="ml-2 text-xs text-muted-foreground">{copy.emptyShell[locale]}</span>
              </Link>
            );
          })}
      </Section>
    </nav>
  );

  return (
    <>
      <div className="fixed top-12 bottom-0 left-0 z-30 w-5" onMouseEnter={() => setOpen(true)} />
      <aside
        aria-hidden={!open}
        className={cn(
          "fixed top-12 bottom-0 left-0 z-40 w-[260px] overflow-y-auto bg-white shadow-xl transition-transform duration-200",
          open ? "translate-x-0" : "pointer-events-none -translate-x-full",
        )}
        onMouseLeave={() => setOpen(false)}
      >
        {panel}
      </aside>
    </>
  );
}

function Section({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  return (
    <details open={open} className="border-t border-border/70 pt-3">
      <summary className="cursor-pointer px-2 text-xs font-semibold tracking-wide text-muted-foreground">{title}</summary>
      <div className="mt-1">{children}</div>
    </details>
  );
}

function TopicLink({
  topicId,
  label,
  current,
  locale,
  anchor = false,
  refined = 0,
  onPick,
}: {
  topicId: string;
  label?: string;
  current: boolean;
  locale: "zh-HK" | "en";
  anchor?: boolean;
  refined?: number;
  onPick?: () => void;
}) {
  const topic = getTopic(topicId);
  if (!topic) return null;
  const title = label ?? topic.name[locale];
  const total = (dseCounts as Record<string, number>)[topicId] || 0;
  return (
    <Link
      id={anchor && current ? `side-cat-${topicId}` : undefined}
      href={`/topics/${topicId}`}
      aria-current={current ? "page" : undefined}
      onClick={onPick}
      className={cn(
        "flex items-baseline justify-between gap-2 rounded-md px-2 py-1 leading-5",
        total === 0 && "opacity-40",
        current ? "bg-accent font-semibold text-primary" : "text-foreground/85 hover:bg-muted",
      )}
    >
      <span>
        <span className="mr-1.5 text-xs text-muted-foreground">{topic.officialUnitNumber}</span>
        {title}
      </span>
      {total > 0 ? (
        <span className="shrink-0 text-xs font-normal text-muted-foreground tabular-nums" data-testid={`progress-${topicId}`}>
          {refined > 0 ? `${refined}/${total}` : total}
        </span>
      ) : null}
    </Link>
  );
}
