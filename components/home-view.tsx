"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { InkRule } from "@/components/ink-rule";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocale } from "@/components/locale-provider";
import { useSequence } from "@/components/sequence-provider";
import { compulsoryTopics, sequences, strands, subjects } from "@/lib/catalogue";
import { messages } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

export function HomeView() {
  const { locale } = useLocale();
  const { setSequenceId } = useSequence();
  const router = useRouter();
  const copy = messages.home;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <section>
        <p className="text-sm text-muted-foreground">{copy.kicker[locale]}</p>
        <h1 className="font-heading mt-3 text-5xl leading-none font-medium tracking-tight sm:text-6xl">
          {messages.brand.name}
        </h1>
        <p className="mt-3 text-2xl leading-snug font-semibold">{messages.brand.subtitle[locale]}</p>
        <p className="mt-5 max-w-2xl leading-8">{copy.lead[locale]}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/topics" className={cn(buttonVariants({ size: "lg" }), "h-11 px-4")}>
            {copy.browse[locale]}
          </Link>
          <Link href="/topics/cp-14" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "h-11 px-4")}>
            {copy.sample[locale]}
          </Link>
        </div>
        <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
          {sequences.map((sequence) => (
            <button
              key={sequence.id}
              type="button"
              className="underline decoration-foreground/30 underline-offset-4"
              onClick={() => {
                setSequenceId(sequence.id);
                router.push("/topics");
              }}
            >
              {sequence.shortName[locale]}
            </button>
          ))}
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">{copy.trust[locale]}</p>
      </section>

      <InkRule className="mt-8" />

      <section className="mt-6">
        <h2 className="font-heading text-2xl font-medium">{copy.strandsTitle[locale]}</h2>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">{copy.strandsBody[locale]}</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {strands.map((strand) => {
            const units = compulsoryTopics.filter((topic) => topic.strandId === strand.id);
            const first = units[0]?.officialUnitNumber ?? 0;
            const last = units[units.length - 1]?.officialUnitNumber ?? 0;
            return (
              <Link key={strand.id} href="/topics" className="sketch block px-3 py-2 hover:bg-accent/50">
                <p className="text-xs tabular-nums text-muted-foreground">
                  {String(first).padStart(2, "0")}–{String(last).padStart(2, "0")}
                </p>
                <p className="text-base font-semibold">{strand.name[locale]}</p>
                <p className="text-sm leading-6 text-muted-foreground">{strand.description[locale]}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-8 grid gap-3 md:grid-cols-2">
        <h2 className="font-heading text-2xl font-medium md:col-span-2">{copy.stepsTitle[locale]}</h2>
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

      <section className="mt-8">
        <h2 className="font-heading text-2xl font-medium">{copy.subjectsTitle[locale]}</h2>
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
