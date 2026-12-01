"use client";

import { usePathname } from "next/navigation";
import { InkRule } from "@/components/ink-rule";
import { useLocale } from "@/components/locale-provider";
import { curriculumSources } from "@/lib/catalogue";
import { messages } from "@/lib/i18n/messages";

export function SiteFooter() {
  const { locale } = useLocale();
  const pathname = usePathname();
  const hideSources = pathname === "/" || pathname.startsWith("/topics");

  return (
    <footer className="mt-12">
      <InkRule />
      <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground">
        <p className="max-w-3xl leading-7">{messages.footer.note[locale]}</p>
        {hideSources ? null : <div>
          <p className="font-semibold text-foreground">{messages.footer.sources[locale]}</p>
          <ul className="mt-2 space-y-1">
            {curriculumSources.map((source) => (
              <li key={source.id}>
                <a className="underline decoration-border underline-offset-4 hover:text-foreground" href={source.href}>
                  {source.title[locale]}
                </a>
              </li>
            ))}
          </ul>
        </div>}
      </div>
    </footer>
  );
}
