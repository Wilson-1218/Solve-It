"use client";

import Link from "next/link";
import { FormulaSandbox } from "@/components/formula-sandbox";
import { LessonDiagram } from "@/components/lesson-diagram";
import { LessonSketch } from "@/components/lesson-sketch";
import lessonFigures from "@/lib/catalogue/lesson-figures.json";
import { MathTex } from "@/components/math-text";
import { QuestionWalkthrough } from "@/components/question-walkthrough";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { useLocale } from "@/components/locale-provider";
import { getMethod } from "@/lib/catalogue/methods";
import type { Lesson, Question } from "@/lib/catalogue/types";
import { messages } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

export function LessonSummary({ lesson, example }: { lesson: Lesson; example?: Question }) {
  const { locale } = useLocale();
  const copy = messages.topic;
  const q = messages.question;
  const diagram = (lessonFigures as Record<string, { questionSvg: string; locateSvg: string }>)[lesson.topicId];

  return (
    <div className="mt-5 space-y-8" data-testid="lesson-summary">
      <section>
        <h3 className="text-xl font-semibold">{copy.recap[locale]}</h3>
        <p className="mt-3 leading-8">{lesson.recap[locale]}</p>
        <h4 className="mt-4 text-sm font-semibold">{copy.keyFacts[locale]}</h4>
        <ul className="mt-2 list-disc space-y-2 pl-5 leading-7">
          {lesson.keyFacts.map((fact, index) => (
            <li key={index}>{fact[locale]}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="text-xl font-semibold">{copy.relations[locale]}</h3>
        <div className="mt-3 grid gap-3">
          {lesson.formulas.map((formula) => (
            <div key={formula.id} className="sketch px-4 py-3">
              <p className="font-semibold">{formula.name[locale]}</p>
              {formula.tex ? <MathTex tex={formula.tex} display /> : null}
              <p className="text-sm leading-6 text-muted-foreground">{formula.useWhen[locale]}</p>
            </div>
          ))}
        </div>
        <FormulaSandbox topicId={lesson.topicId} />
      </section>

      <section>
        <h3 className="text-xl font-semibold">{copy.reminders[locale]}</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
          {lesson.reminders.map((reminder, index) => (
            <li key={index}>{reminder[locale]}</li>
          ))}
        </ul>
        {lesson.levelNote ? (
          <p className="mt-3 text-sm leading-7 text-muted-foreground">{lesson.levelNote[locale]}</p>
        ) : null}
      </section>

      <section>
        <h3 className="text-xl font-semibold">{copy.illustration[locale]}</h3>
        <p className="mt-3 leading-8">{lesson.illustration.stem[locale]}</p>
        {diagram ? (
          <>
            <LessonDiagram questionSvg={diagram.questionSvg} locateSvg={diagram.locateSvg} />
            {lesson.illustration.caption ? (
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{lesson.illustration.caption[locale]}</p>
            ) : null}
          </>
        ) : lesson.illustration.preset ? (
          <figure className="sketch mt-3 p-3">
            <LessonSketch preset={lesson.illustration.preset} />
            {lesson.illustration.caption ? (
              <figcaption className="mt-2 text-sm leading-6 text-muted-foreground">
                {lesson.illustration.caption[locale]}
              </figcaption>
            ) : null}
          </figure>
        ) : null}
        <div className="mt-4 space-y-3">
          <p className="text-sm font-semibold">{q.locate[locale]}</p>
          <p className="leading-8">{lesson.illustration.locate[locale]}</p>
          <p className="text-sm font-semibold">{q.calculate[locale]}</p>
          <ol className="space-y-3">
            {lesson.illustration.steps.map((step, index) => {
              const method = getMethod(step.methodId);
              return (
                <li key={index} className="sketch px-3 py-2">
                  <p className="text-sm text-muted-foreground">{method?.label[locale] ?? step.methodId}</p>
                  <MathTex tex={step.tex} display />
                  <p className="text-sm leading-6">{step.note[locale]}</p>
                </li>
              );
            })}
          </ol>
          <p className="text-sm font-semibold">{q.closing[locale]}</p>
          <p className="leading-8">{lesson.illustration.closing[locale]}</p>
        </div>
      </section>

      {example ? (
        <section>
          <h3 className="text-xl font-semibold">{copy.example[locale]}</h3>
          <div className="mt-4">
            <QuestionWalkthrough question={example} initialRevealed="all" />
          </div>
        </section>
      ) : null}

      <section>
        <h3 className="text-sm font-semibold">{copy.methods[locale]}</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {lesson.methodIds.map((id) => (
            <Badge key={id} variant="outline" render={<a href={`/methods?tag=${id}`} />}>
              {getMethod(id)?.label[locale] ?? id}
            </Badge>
          ))}
        </div>
      </section>

      <Link href="#practice" className={cn(buttonVariants({ variant: "outline" }), "h-10 px-4")}>
        {copy.toPractice[locale]}
      </Link>
    </div>
  );
}
