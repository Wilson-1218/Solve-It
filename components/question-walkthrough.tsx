"use client";

import { useState } from "react";
import { QuestionSketch } from "@/components/question-sketch";
import { TriangleSketch } from "@/components/triangle-figure";
import { RichText } from "@/components/rich-text";
import { MathTex } from "@/components/math-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/components/locale-provider";
import { getTopic } from "@/lib/catalogue";
import type { Difficulty, LevelTag, PaperPlacement, Question, SolutionStep } from "@/lib/catalogue/types";
import { messages } from "@/lib/i18n/messages";

export function QuestionWalkthrough({
  question,
  initialRevealed = "none",
}: {
  question: Question;
  initialRevealed?: "none" | "all";
}) {
  const { locale, questionLocale } = useLocale();
  const [shown, setShown] = useState(initialRevealed === "all" ? question.steps.length : 0);
  const [openHint, setOpenHint] = useState<string | null>(null);
  const [showWork, setShowWork] = useState(false);
  const hasConstruction = question.figure?.kind === "triangle" && Boolean(question.figure.altitudeToSideC);
  const upcoming = question.steps[shown];
  const copy = messages.question;

  return (
    <article
      className="space-y-5"
      data-testid={`question-${question.id}`}
      id={question.id}
    >
      <div className="flex flex-wrap gap-2">
        <Badge variant="outline">{copy.original[locale]}</Badge>
        <Badge variant="secondary">
          {copy.level[locale]} · {levelLabel(question.level, locale)}
        </Badge>
        <Badge variant="secondary">
          {copy.difficulty[locale]} · {difficultyLabel(question.difficulty, locale)}
        </Badge>
        {question.paperPlacement === "none" ? null : (
          <Badge variant="secondary">
            {copy.paper[locale]} · {paperLabel(question.paperPlacement, locale)}
          </Badge>
        )}
        {question.methodTags.map((tag) => (
          <Badge key={tag.id} variant="outline" render={<a href={`/methods?tag=${tag.id}`} />}>
            {tag.label[locale]}
          </Badge>
        ))}
      </div>
      <RichText blocks={question.stem} locale={questionLocale} />
      <p className="text-sm text-muted-foreground">
        {copy.extraTopics[locale]}
        {": "}
        {question.additionalTopicIds.length === 0
          ? copy.none[locale]
          : question.additionalTopicIds
              .map((id) => getTopic(id)?.name[locale] ?? id)
              .join("、")}
      </p>
      {question.figure?.kind === "triangle" ? (
        <figure className="figure-stage question-figure sketch min-w-0 p-3 sm:p-4">
          {hasConstruction ? (
            <div className="mb-2 flex flex-wrap gap-2">
              <button type="button" className={`border px-2 py-1 text-sm ${showWork ? "" : "bg-[#111827] text-white"}`} onClick={() => setShowWork(false)}>
                ⚫ {locale === "zh-HK" ? "原題圖" : "Printed figure"}
              </button>
              <button type="button" className={`border border-[#fecaca] px-2 py-1 text-sm ${showWork ? "bg-[#dc2626] text-white" : ""}`} onClick={() => setShowWork(true)}>
                🔴 {locale === "zh-HK" ? "在圖上動手" : "Work on the figure"}
              </button>
            </div>
          ) : null}
          <TriangleSketch figure={question.figure} showWork={showWork} />
          <figcaption className="mt-2 space-y-1 text-sm leading-6 text-muted-foreground">
            <p>{question.figure.caption[locale]}</p>
            <p>{copy.sameFigure[locale]}</p>
          </figcaption>
        </figure>
      ) : question.figure ? (
        <figure className="figure-stage question-figure sketch min-w-0 p-3 sm:p-4">
          <QuestionSketch figure={question.figure} locale={locale} />
          <figcaption className="mt-2 space-y-1 text-sm leading-6 text-muted-foreground">
            <p>{question.figure.caption[locale]}</p>
            <p>{copy.sameFigure[locale]}</p>
          </figcaption>
        </figure>
      ) : null}

      <div className="space-y-4">
        {question.steps.slice(0, shown).map((step, index) => (
          <StepCard key={step.id} step={step} index={index} onLocate={() => hasConstruction && setShowWork(true)} />
        ))}
      </div>

      {upcoming ? (
        <div className="sketch p-4">
          <p className="text-sm leading-7 text-muted-foreground">{copy.tryFirst[locale]}</p>
          <p className="mt-2 font-semibold">
            {upcoming.act === "locate" ? copy.locate[locale] : copy.calculate[locale]}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              variant="outline"
              data-testid={`hint-${question.id}`}
              aria-expanded={openHint === upcoming.id}
              onClick={() => setOpenHint((current) => (current === upcoming.id ? null : upcoming.id))}
            >
              {openHint === upcoming.id ? copy.hideHint[locale] : copy.stuck[locale]}
            </Button>
            <Button data-testid={`reveal-${question.id}`} onClick={() => setShown((count) => count + 1)}>
              {copy.showStep[locale]}
            </Button>
            <Button variant="secondary" onClick={() => setShown(question.steps.length)}>
              {copy.showAll[locale]}
            </Button>
          </div>
          {openHint === upcoming.id ? (
            <div className="mt-4 rounded-xl bg-muted px-4 py-3" role="note">
              <p className="text-sm font-semibold">{copy.hintLabel[locale]}</p>
              <p className="mt-1 text-sm text-muted-foreground">{copy.hintNote[locale]}</p>
              <div className="mt-2">
                <RichText blocks={upcoming.hint} locale={locale} />
              </div>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm text-muted-foreground">{copy.done[locale]}</p>
          <Button variant="outline" onClick={() => { setShown(0); setOpenHint(null); }}>
            {copy.reset[locale]}
          </Button>
        </div>
      )}
    </article>
  );
}

function StepCard({ step, index, onLocate }: { step: SolutionStep; index: number; onLocate?: () => void }) {
  const { locale } = useLocale();
  const copy = messages.question;
  const locateCount = step.act === "locate" ? index + 1 : undefined;

  return (
    <section className="sketch p-4 sm:p-5" tabIndex={0} onFocus={() => step.act === "locate" && onLocate?.()}>
      <h3 className="font-heading text-xl font-medium">
        {step.act === "locate" ? copy.locate[locale] : copy.calculate[locale]}
        {locateCount ? ` ${locateCount}` : ""}
      </h3>
      <div className="mt-4 space-y-4">
        {step.act === "locate" ? (
          <>
            <Field label={copy.find[locale]}>
              <RichText blocks={step.find} locale={locale} />
            </Field>
            <Field label={copy.why[locale]}>
              <RichText blocks={step.why} locale={locale} />
            </Field>
            <Field label={copy.action[locale]}>
              <RichText blocks={step.action} locale={locale} />
            </Field>
          </>
        ) : (
          <>
            <Field label={copy.identify[locale]}>
              <RichText blocks={step.identify} locale={locale} />
            </Field>
            <Field label={copy.formula[locale]}>
              <p className="mb-1 text-sm text-muted-foreground">{step.formulaName[locale]}</p>
              <MathTex tex={step.formulaTex} display />
            </Field>
            <Field label={copy.reason[locale]}>
              <RichText blocks={step.formulaReason} locale={locale} />
            </Field>
            <Field label={copy.algebra[locale]}>
              <ol className="space-y-3">
                {step.algebra.map((line, lineIndex) => (
                  <li key={lineIndex}>
                    <MathTex tex={line.tex} display />
                    {line.note ? <RichText blocks={line.note} locale={locale} /> : null}
                  </li>
                ))}
              </ol>
            </Field>
            <Field label={copy.closing[locale]}>
              <RichText blocks={step.closing} locale={locale} />
            </Field>
          </>
        )}
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-border/80 pt-3 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
      <div className="text-sm font-semibold">{label}</div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function levelLabel(level: LevelTag, locale: "zh-HK" | "en") {
  return level === "foundation" ? messages.question.foundation[locale] : messages.question.nonFoundation[locale];
}

function difficultyLabel(difficulty: Difficulty, locale: "zh-HK" | "en") {
  if (difficulty === "foundation") return messages.question.diffFoundation[locale];
  if (difficulty === "standard") return messages.question.diffStandard[locale];
  return messages.question.diffExam[locale];
}

function paperLabel(paper: PaperPlacement, locale: "zh-HK" | "en") {
  if (paper === "none") return "";
  if (paper === "paper1-a1") return messages.question.p1a1[locale];
  if (paper === "paper1-a2") return messages.question.p1a2[locale];
  if (paper === "paper1-b") return messages.question.p1b[locale];
  return messages.question.p2[locale];
}
