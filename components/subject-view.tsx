"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocale } from "@/components/locale-provider";
import type { Subject } from "@/lib/catalogue/types";
import { messages } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

export function SubjectView({ subject }: { subject: Subject }) {
  const { locale } = useLocale();
  const copy = messages.subject;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm font-semibold text-primary">{messages.home.subjectsTitle[locale]}</p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h1 className="font-heading text-4xl font-medium tracking-tight">{subject.name[locale]}</h1>
        <Badge variant={subject.status === "active" ? "default" : "outline"}>
          {subject.status === "active" ? messages.home.active[locale] : messages.home.reserved[locale]}
        </Badge>
      </div>
      <p className="mt-4 leading-8 text-muted-foreground">{subject.description[locale]}</p>
      {subject.id === "math-compulsory" ? (
        <Link href="/topics" className={cn(buttonVariants(), "mt-6 h-11 px-4")}>
          {copy.browseCompulsory[locale]}
        </Link>
      ) : null}
      {subject.sections.length === 0 ? (
        <p className="mt-8 leading-7">{copy.noSections[locale]}</p>
      ) : (
        <div className="mt-8 space-y-3">
          {subject.sections.map((section) => (
            <Card key={section.id}>
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <CardTitle>{section.name[locale]}</CardTitle>
                  <Badge variant="outline">{copy.shellTitle[locale]}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-7">{section.summary[locale]}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      <div className="mt-8">
        <Link href="/" className={cn(buttonVariants({ variant: "outline" }))}>
          {copy.back[locale]}
        </Link>
      </div>
    </div>
  );
}
