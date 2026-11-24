"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocale } from "@/components/locale-provider";
import { compulsoryTopics, sequences, strands, subjects } from "@/lib/catalogue";
import { messages } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

export function HomeView() {
  const { locale } = useLocale();
  const copy = messages.home;
  const readyLessons = 1;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
      <section className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(16rem,0.7fr)]">
        <div>
          <p className="text-sm font-semibold tracking-wide text-primary">{copy.kicker[locale]}</p>
          <h1 className="font-heading mt-3 text-5xl leading-none font-medium tracking-tight sm:text-6xl">
            {messages.brand.name}
          </h1>
          <p className="mt-3 text-2xl leading-snug font-semibold sm:text-3xl">
            {messages.brand.subtitle[locale]}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            {copy.lead[locale]}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/topics" className={cn(buttonVariants({ size: "lg" }), "h-11 px-4")}>
              {copy.browse[locale]}
            </Link>
            <Link
              href="/topics/cp-14"
              className={cn(buttonVariants({ size: "lg", variant: "outline" }), "h-11 px-4")}
            >
              {copy.sample[locale]}
            </Link>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">{copy.trust[locale]}</p>
        </div>
        <dl className="grid grid-cols-3 gap-3 rounded-2xl border border-border bg-card p-4">
          <Stat value="20" label={copy.statsTopics[locale]} />
          <Stat value={String(sequences.length)} label={copy.statsSequences[locale]} />
          <Stat value={String(readyLessons)} label={copy.statsLesson[locale]} />
        </dl>
      </section>

      <section className="mt-14">
        <h2 className="font-heading text-3xl font-medium">{copy.strandsTitle[locale]}</h2>
        <p className="mt-2 max-w-2xl leading-7 text-muted-foreground">{copy.strandsBody[locale]}</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {strands.map((strand) => {
            const units = compulsoryTopics.filter((topic) => topic.strandId === strand.id);
            const first = units[0]?.officialUnitNumber ?? 0;
            const last = units[units.length - 1]?.officialUnitNumber ?? 0;
            return (
              <Link
                key={strand.id}
                href="/topics"
                className="rounded-2xl border border-border bg-card px-4 py-4 transition-colors hover:bg-muted"
              >
                <p className="text-xs font-semibold tracking-wide text-primary tabular-nums">
                  {String(first).padStart(2, "0")}–{String(last).padStart(2, "0")}
                </p>
                <p className="mt-1 text-lg font-semibold">{strand.name[locale]}</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{strand.description[locale]}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-14 grid gap-4 md:grid-cols-2">
        <h2 className="font-heading text-3xl font-medium md:col-span-2">{copy.stepsTitle[locale]}</h2>
        <Card>
          <CardHeader>
            <CardTitle>{copy.locateTitle[locale]}</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-base leading-7">{copy.locateBody[locale]}</CardDescription>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{copy.calculateTitle[locale]}</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-base leading-7">{copy.calculateBody[locale]}</CardDescription>
          </CardContent>
        </Card>
      </section>

      <section className="mt-14">
        <h2 className="font-heading text-3xl font-medium">{copy.subjectsTitle[locale]}</h2>
        <p className="mt-2 max-w-2xl leading-7 text-muted-foreground">{copy.subjectsBody[locale]}</p>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {subjects.map((subject) => {
            const href = subject.id === "math-compulsory" ? "/topics" : `/subjects/${subject.id}`;
            return (
              <Link key={subject.id} href={href} className="block">
                <Card className="h-full transition-colors hover:bg-muted">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-3">
                      <CardTitle>{subject.name[locale]}</CardTitle>
                      <Badge variant={subject.status === "active" ? "default" : "outline"}>
                        {subject.status === "active" ? copy.active[locale] : copy.reserved[locale]}
                      </Badge>
                    </div>
                    <CardDescription className="text-sm leading-6">{subject.description[locale]}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dt className="text-xs leading-5 text-muted-foreground">{label}</dt>
      <dd className="font-heading mt-1 text-3xl font-medium tabular-nums">{value}</dd>
    </div>
  );
}
