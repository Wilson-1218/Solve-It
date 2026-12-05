"use client";

import { useMemo, useState } from "react";
import {
  ArrowDown,
  CheckCircle2,
  ChevronRight,
  Eye,
  Lightbulb,
  Pin,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  LabFigureCanvas,
  type PersistentOverlayItem,
} from "@/components/lab-figure-canvas";
import { PaperStem } from "@/components/bank-stem";
import { useLocale } from "@/components/locale-provider";
import { RichMathText, StepProse } from "@/components/rich-math-text";
import type { BankQuestion } from "@/lib/bank/types";
import { LAB_PROTOTYPES } from "@/lib/lab/prototypes";
import type {
  DirectMarkKind,
  LabBackwardNode,
  LabForwardStep,
  LabPrototype,
  LabReasonChip,
} from "@/lib/lab/types";
import { cn } from "@/lib/utils";

type Stage = "mark" | "translate" | "backward" | "forward";

const DIRECT_KIND_STYLE: Record<DirectMarkKind, string> = {
  parallel: "bg-[#eff6ff] text-[#1d4ed8] border-[#bfdbfe]",
  angle: "bg-amber-50 text-amber-800 border-amber-200",
  ratio: "bg-indigo-50 text-indigo-800 border-indigo-200",
  area: "bg-emerald-50 text-emerald-800 border-emerald-200",
  rightAngle: "bg-sky-50 text-sky-800 border-sky-200",
  equal: "bg-teal-50 text-teal-800 border-teal-200",
  target: "bg-[#fef2f2] text-[#b91c1c] border-[#fecaca]",
};

function ReasonChipButton({
  chip,
  isActive,
  isPinned,
  locale,
  onHover,
  onLeave,
  onTogglePin,
}: {
  chip: LabReasonChip;
  isActive: boolean;
  isPinned: boolean;
  locale: "zh-HK" | "en";
  onHover: () => void;
  onLeave: () => void;
  onTogglePin: () => void;
}) {
  return (
    <button
      type="button"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onFocus={onHover}
      onBlur={onLeave}
      onClick={(event) => {
        event.stopPropagation();
        onTogglePin();
      }}
      aria-pressed={isPinned}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-all",
        isPinned
          ? "border-[#7c3aed] bg-[#7c3aed] text-white shadow-xs"
          : isActive
            ? "border-[#7c3aed] bg-[#f5f3ff] text-[#6d28d9] ring-1 ring-[#7c3aed]/40"
            : "border-[#cbd5e1] bg-white text-foreground hover:border-[#7c3aed] hover:bg-[#f5f3ff]/70",
      )}
    >
      {isPinned ? (
        <Pin className="size-3 shrink-0" aria-hidden="true" />
      ) : (
        <Eye className="size-3 shrink-0 opacity-75" aria-hidden="true" />
      )}
      <RichMathText text={chip.label[locale]} />
    </button>
  );
}

export function LabWorkspace({
  questions,
}: {
  questions: Record<string, BankQuestion>;
}) {
  const { locale } = useLocale();
  const zh = locale === "zh-HK";

  const [protoIndex, setProtoIndex] = useState(0);
  const [stage, setStage] = useState<Stage>("mark");
  const [markedDirectIds, setMarkedDirectIds] = useState<string[]>([]);
  const [revealedLayer, setRevealedLayer] = useState(0);
  const [chipHoverId, setChipHoverId] = useState<string | null>(null);
  const [cardHoverId, setCardHoverId] = useState<string | null>(null);
  const [pinnedHighlightId, setPinnedHighlightId] = useState<string | null>(null);
  const [pinnedForwardChipIds, setPinnedForwardChipIds] = useState<string[]>([]);
  const [hoveredTranslationId, setHoveredTranslationId] = useState<string | null>(null);
  const [pickedChoice, setPickedChoice] = useState<string | null>(null);

  const prototype: LabPrototype = LAB_PROTOTYPES[protoIndex] || LAB_PROTOTYPES[0];
  const question = questions[prototype.questionId];

  const maxLayer = useMemo(
    () => Math.max(0, ...prototype.backwardNodes.map((node) => node.layer)),
    [prototype],
  );

  const allDirectIds = useMemo(
    () => prototype.directMarks.map((item) => item.id),
    [prototype],
  );

  const activeDirectIds = stage === "mark" ? markedDirectIds : allDirectIds;

  const allPossibleMarkOps = useMemo(
    () => prototype.backwardNodes.flatMap((node) => node.unlockAuxOps || []),
    [prototype],
  );

  const persistentItems = useMemo(
    () =>
      prototype.directMarks
        .filter((item) => activeDirectIds.includes(item.id))
        .map((item) => ({
          id: item.id,
          highlightId: item.highlightId,
          overlay: item.persistentOverlay,
        })),
    [prototype, activeDirectIds],
  );

  const forwardPersistentItems = useMemo(() => {
    if (stage !== "forward") return [];
    const out: PersistentOverlayItem[] = [];
    for (const step of prototype.forwardSteps) {
      for (const chip of step.reasonChips) {
        if (pinnedForwardChipIds.includes(chip.id) && chip.derivedOverlay) {
          out.push({
            id: `fwd-${chip.id}`,
            highlightId: chip.highlightId,
            overlay: chip.derivedOverlay,
          });
        }
      }
    }
    return out;
  }, [prototype, stage, pinnedForwardChipIds]);

  const allPersistentItems = useMemo(
    () => [...persistentItems, ...forwardPersistentItems],
    [persistentItems, forwardPersistentItems],
  );

  const auxOps = useMemo(() => {
    if (stage !== "backward" && stage !== "forward") return [];
    return prototype.backwardNodes
      .filter(
        (node) =>
          node.unlockAuxOps?.length &&
          (stage === "forward" || node.layer <= revealedLayer),
      )
      .flatMap((node) => node.unlockAuxOps || []);
  }, [prototype, stage, revealedLayer]);

  const effectiveHighlightId =
    stage === "forward"
      ? chipHoverId ?? cardHoverId
      : chipHoverId ?? pinnedHighlightId ?? cardHoverId;
  const activeHighlight = effectiveHighlightId
    ? prototype.highlights[effectiveHighlightId] || null
    : null;

  const layers = useMemo(() => {
    const map = new Map<number, LabBackwardNode[]>();
    for (const node of prototype.backwardNodes) {
      if (node.layer > revealedLayer) continue;
      const list = map.get(node.layer) || [];
      list.push(node);
      map.set(node.layer, list);
    }
    return [...map.entries()].sort((a, b) => a[0] - b[0]);
  }, [prototype, revealedLayer]);

  function selectPrototype(index: number) {
    setProtoIndex(index);
    setStage("mark");
    setMarkedDirectIds([]);
    setRevealedLayer(0);
    setChipHoverId(null);
    setCardHoverId(null);
    setPinnedHighlightId(null);
    setPinnedForwardChipIds([]);
    setHoveredTranslationId(null);
    setPickedChoice(null);
  }

  function toggleDirectMark(id: string) {
    setMarkedDirectIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function togglePin(highlightId: string) {
    setPinnedHighlightId((current) => (current === highlightId ? null : highlightId));
  }

  function toggleForwardChipPin(chipId: string) {
    setPinnedForwardChipIds((current) =>
      current.includes(chipId)
        ? current.filter((item) => item !== chipId)
        : [...current, chipId],
    );
  }

  function toggleForwardStepPin(step: LabForwardStep) {
    const chipIds = step.reasonChips
      .filter((chip) => Boolean(chip.derivedOverlay))
      .map((chip) => chip.id);
    if (chipIds.length === 0) return;
    setPinnedForwardChipIds((current) => {
      const allPinned = chipIds.every((id) => current.includes(id));
      if (allPinned) {
        return current.filter((id) => !chipIds.includes(id));
      }
      const next = [...current];
      for (const id of chipIds) {
        if (!next.includes(id)) next.push(id);
      }
      return next;
    });
  }

  function enterStage(next: Stage) {
    setChipHoverId(null);
    setCardHoverId(null);
    setPinnedHighlightId(null);
    if (next !== "mark") {
      setMarkedDirectIds(allDirectIds);
    }
    setStage(next);
  }

  if (!question) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <p className="text-muted-foreground">
          {zh ? "找不到對應題庫資料。" : "Prototype question not found in bank."}
        </p>
      </div>
    );
  }

  const answerLetter = (question.answer || "").replace(/[^A-D]/gi, "").toUpperCase();
  const pickedLetter = pickedChoice?.replace(/[^A-D]/gi, "").toUpperCase() || "";
  const matchedDistractor = prototype.distractors.find(
    (item) => item.choice.toUpperCase() === pickedLetter,
  );

  return (
    <div className="lab-wide-page mx-auto w-full px-4 py-4 sm:px-6 lg:px-8">
      <header className="border-b border-border/70 pb-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                {zh
                  ? "Solve-It 教學思維實驗室 · /lab"
                  : "Solve-It Pedagogy Lab · /lab"}
              </p>
              <span className="rounded-full border border-border bg-white px-2.5 py-0.5 text-[11px] text-muted-foreground">
                {zh ? "2 道 2026 DSE MC 原型" : "2 × 2026 DSE MC Prototypes"}
              </span>
            </div>
            <h1 className="font-heading mt-1 text-2xl font-medium tracking-tight sm:text-3xl">
              {zh
                ? "標出直接資料 → 審題翻譯 → 從所求倒推 ＋ 理由懸停高亮"
                : "Mark Direct Data → Translate Cues → Work Backwards + Hover Highlights"}
            </h1>
          </div>

          <div className="grid shrink-0 gap-2 sm:grid-cols-2 lg:w-[34rem]">
            {LAB_PROTOTYPES.map((item, idx) => {
              const active = idx === protoIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectPrototype(idx)}
                  className={cn(
                    "sketch flex flex-col items-start gap-0.5 px-3 py-2 text-left transition-colors",
                    active
                      ? "bg-white ring-2 ring-[#111827]"
                      : "bg-white/60 opacity-85 hover:bg-white hover:opacity-100",
                  )}
                >
                  <span className="text-[11px] font-semibold text-primary">
                    {item.badge[locale]}
                  </span>
                  <span className="line-clamp-1 text-xs font-semibold text-foreground sm:text-sm">
                    <RichMathText text={item.title[locale]} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <div className="mt-5 grid grid-cols-1 items-start gap-6 md:grid-cols-12 xl:gap-8">
        <section className="min-w-0 md:sticky md:top-16 md:col-span-7 md:self-start">
          <LabFigureCanvas
            key={prototype.id}
            templateOps={question.figure?.ops || []}
            allPossibleMarkOps={allPossibleMarkOps}
            activeMarkOps={auxOps}
            persistentItems={allPersistentItems}
            directMarkCount={allPersistentItems.length}
            auxLineCount={auxOps.length}
            activeHighlight={activeHighlight}
            isPinned={
              stage === "forward"
                ? pinnedForwardChipIds.length > 0
                : Boolean(pinnedHighlightId)
            }
            onClearPin={() => {
              if (stage === "forward") {
                setPinnedForwardChipIds([]);
              } else {
                setPinnedHighlightId(null);
              }
            }}
            locale={locale}
          />
          <p className="mt-2 px-1 text-xs leading-5 text-muted-foreground">
            <RichMathText text={prototype.summary[locale]} />
          </p>
        </section>

        <section className="min-w-0 space-y-4 md:col-span-5">
          <article className="sketch p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span className="font-medium text-foreground">
                {question.year} {question.paper} Q{question.qNo} · Section{" "}
                {question.section}
              </span>
              <span>
                {zh
                  ? "滑鼠移過螢光句可看圖形"
                  : "Hover stem phrases to inspect figure"}
              </span>
            </div>

            <div className="mt-2.5 text-base leading-8 text-foreground">
              {prototype.stemSegments.map((seg, idx) => {
                const linkedTranslation = seg.translationId
                  ? prototype.translations.find((t) => t.id === seg.translationId)
                  : undefined;
                const hlId = seg.isTarget
                  ? prototype.targetHighlightId
                  : linkedTranslation?.highlightId;
                if (!hlId) {
                  return <RichMathText key={idx} text={seg.text[locale]} />;
                }
                return (
                  <span
                    key={idx}
                    tabIndex={0}
                    onMouseEnter={() => {
                      setChipHoverId(hlId);
                      if (seg.translationId) setHoveredTranslationId(seg.translationId);
                    }}
                    onMouseLeave={() => {
                      setChipHoverId(null);
                      setHoveredTranslationId(null);
                    }}
                    onFocus={() => {
                      setChipHoverId(hlId);
                      if (seg.translationId) setHoveredTranslationId(seg.translationId);
                    }}
                    onBlur={() => {
                      setChipHoverId(null);
                      setHoveredTranslationId(null);
                    }}
                    onClick={() => togglePin(hlId)}
                    className={cn(
                      "cursor-pointer rounded px-1 py-0.5 transition-colors",
                      seg.isTarget
                        ? "bg-[#fef2f2] font-semibold text-[#b91c1c] underline decoration-[#dc2626]/60 decoration-wavy underline-offset-4"
                        : hoveredTranslationId === seg.translationId ||
                            pinnedHighlightId === hlId
                          ? "bg-[#ede9fe] text-[#5b21b6]"
                          : "bg-[#f5f3ff] underline decoration-[#7c3aed]/45 decoration-dotted underline-offset-4 hover:bg-[#ede9fe]",
                    )}
                  >
                    <RichMathText text={seg.text[locale]} />
                  </span>
                );
              })}
            </div>

            {question.choices?.length ? (
              <div className="mt-3.5">
                <ul className="grid grid-cols-2 gap-2">
                  {question.choices.map((choice) => {
                    const letter = choice.label.replace(/[^A-D]/gi, "").toUpperCase();
                    const picked = pickedChoice === choice.label;
                    const right = picked && letter === answerLetter;
                    const wrong = picked && letter !== answerLetter;
                    return (
                      <li key={choice.label}>
                        <button
                          type="button"
                          onClick={() => setPickedChoice(choice.label)}
                          className={cn(
                            "w-full rounded border px-3 py-1.5 text-left text-sm transition-colors",
                            right
                              ? "border-emerald-600 bg-emerald-50 text-emerald-950"
                              : wrong
                                ? "border-red-600 bg-red-50 text-red-900"
                                : "border-border bg-white hover:bg-muted/60",
                          )}
                        >
                          <span className="font-semibold">{choice.label} </span>
                          <PaperStem text={choice.text} className="inline" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
                {pickedLetter && matchedDistractor ? (
                  <div
                    className={cn(
                      "mt-2.5 rounded border p-2.5 text-xs leading-5",
                      pickedLetter === answerLetter
                        ? "border-emerald-600 bg-emerald-50 text-emerald-950"
                        : "border-red-600 bg-red-50 text-red-900",
                    )}
                  >
                    <p className="font-medium">
                      <RichMathText text={matchedDistractor.why[locale]} />
                    </p>
                    <p className="mt-1 opacity-90">
                      <RichMathText text={matchedDistractor.check[locale]} />
                    </p>
                  </div>
                ) : null}
              </div>
            ) : null}
          </article>

          <div
            role="tablist"
            aria-label={zh ? "思考流程階段" : "Reasoning stages"}
            className="grid grid-cols-2 gap-1.5 sm:grid-cols-4"
          >
            {(
              [
                {
                  id: "mark",
                  zhLabel: "① 標出資料",
                  enLabel: "① Mark Givens",
                },
                {
                  id: "translate",
                  zhLabel: "② 審題翻譯",
                  enLabel: "② Translate",
                },
                {
                  id: "backward",
                  zhLabel: "③ 從所求倒推",
                  enLabel: "③ Backwards",
                },
                {
                  id: "forward",
                  zhLabel: "④ 順向計算",
                  enLabel: "④ Solve",
                },
              ] as const
            ).map((tab) => {
              const active = stage === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => enterStage(tab.id)}
                  className={cn(
                    "rounded-lg border px-2 py-2 text-center text-xs font-semibold transition-all",
                    active
                      ? "border-[#111827] bg-[#111827] text-white shadow-xs"
                      : "border-border bg-white text-foreground hover:bg-muted/70",
                  )}
                >
                  {zh ? tab.zhLabel : tab.enLabel}
                </button>
              );
            })}
          </div>

          {stage === "mark" ? (
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/80 bg-white px-3.5 py-2.5">
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    {zh
                      ? "先把題幹的「直接資料」一項項標到圖上"
                      : "First mark every direct stem fact onto the figure"}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {zh
                      ? `已標 ${markedDirectIds.length} / ${prototype.directMarks.length} 項 · 標好後進入後續步驟會永久保留在左圖`
                      : `${markedDirectIds.length} / ${prototype.directMarks.length} marked · All marks stay visible in later stages`}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setMarkedDirectIds(allDirectIds)}
                    className="rounded border border-[#2563eb]/40 bg-[#eff6ff] px-2.5 py-1 text-xs font-medium text-[#1d4ed8] hover:bg-[#dbeafe]"
                  >
                    {zh ? "一鍵全部標上圖" : "Mark All"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMarkedDirectIds([])}
                    className="rounded border border-border bg-white px-2 py-1 text-xs text-muted-foreground hover:bg-muted"
                  >
                    {zh ? "清除" : "Clear"}
                  </button>
                </div>
              </div>

              {prototype.directMarks.map((item) => {
                const isMarked = markedDirectIds.includes(item.id);
                return (
                  <article
                    key={item.id}
                    onClick={() => toggleDirectMark(item.id)}
                    onMouseEnter={() => setCardHoverId(item.highlightId)}
                    onMouseLeave={() => setCardHoverId(null)}
                    className={cn(
                      "cursor-pointer rounded-lg border p-3.5 transition-all",
                      isMarked
                        ? "border-emerald-500 bg-emerald-50/45"
                        : "border-border/80 bg-white hover:border-[#2563eb]",
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={cn(
                          "rounded border px-2 py-0.5 text-[11px] font-semibold",
                          DIRECT_KIND_STYLE[item.kind],
                        )}
                      >
                        {item.kindLabel[locale]}
                      </span>
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleDirectMark(item.id);
                        }}
                        className={cn(
                          "rounded border px-2.5 py-0.5 text-xs font-medium transition-colors",
                          isMarked
                            ? "border-emerald-600 bg-emerald-600 text-white"
                            : "border-[#111827]/30 bg-white text-foreground hover:bg-muted",
                        )}
                      >
                        {isMarked
                          ? zh
                            ? "✓ 已標在圖上"
                            : "✓ Marked"
                          : zh
                            ? "＋ 標到圖上"
                            : "＋ Mark Figure"}
                      </button>
                    </div>

                    <p className="mt-2 text-sm font-semibold text-foreground">
                      <RichMathText text={item.stemFact[locale]} />
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      <RichMathText text={item.markNote[locale]} />
                    </p>
                  </article>
                );
              })}

              <button
                type="button"
                onClick={() => enterStage("translate")}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#111827] px-4 py-3 text-sm font-semibold text-white hover:bg-[#111827]/90"
              >
                {zh
                  ? "標好直接資料（後續步驟將保留）→ 進入 ② 審題翻譯"
                  : "Direct Data Marked (Stays Visible) → ② Translate"}
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </section>
          ) : null}

          {stage === "translate" ? (
            <section className="space-y-3">
              <div className="flex items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50/70 px-3.5 py-2 text-xs font-medium text-emerald-950">
                <CheckCircle2 className="size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <p>
                  {zh
                    ? "題幹直接資料已全部保留在左圖！現在把每句條件翻譯成幾何武器："
                    : "All direct stem marks stay on the figure. Now translate each cue into a geometric tool:"}
                </p>
              </div>

              {prototype.translations.map((item, idx) => {
                const isLinkedHover = hoveredTranslationId === item.id;
                return (
                  <article
                    key={item.id}
                    onMouseEnter={() => setCardHoverId(item.highlightId)}
                    onMouseLeave={() => setCardHoverId(null)}
                    className={cn(
                      "rounded-lg border bg-white p-3.5 transition-all",
                      isLinkedHover
                        ? "border-[#7c3aed] ring-2 ring-[#7c3aed]/25"
                        : "border-border/80 hover:border-[#7c3aed]/60",
                    )}
                  >
                    <span className="text-xs font-semibold text-[#6d28d9]">
                      {zh ? `線索 ${idx + 1}` : `Cue ${idx + 1}`}
                    </span>

                    <p className="mt-1 text-sm font-semibold text-foreground">
                      <RichMathText text={item.cue[locale]} />
                    </p>
                    <p className="mt-1.5 text-sm leading-6 text-foreground/90">
                      <span className="mr-1.5 rounded bg-[#f5f3ff] px-1.5 py-0.5 text-xs font-semibold text-[#6d28d9]">
                        {zh ? "翻譯" : "Means"}
                      </span>
                      <RichMathText text={item.translation[locale]} />
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {zh ? "看圖配合：" : "On figure: "}
                      <RichMathText text={item.figureAction[locale]} />
                    </p>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {item.reasonChips.map((chip) => (
                        <ReasonChipButton
                          key={chip.id}
                          chip={chip}
                          locale={locale}
                          isActive={effectiveHighlightId === chip.highlightId}
                          isPinned={pinnedHighlightId === chip.highlightId}
                          onHover={() => setChipHoverId(chip.highlightId)}
                          onLeave={() => setChipHoverId(null)}
                          onTogglePin={() => togglePin(chip.highlightId)}
                        />
                      ))}
                    </div>
                  </article>
                );
              })}

              <button
                type="button"
                onClick={() => enterStage("backward")}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#111827] px-4 py-3 text-sm font-semibold text-white hover:bg-[#111827]/90"
              >
                {zh
                  ? "條件已翻譯完成 → 進入 ③ 從所求倒推"
                  : "Cues Translated → Go to ③ Work Backwards"}
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </section>
          ) : null}

          {stage === "backward" ? (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/80 bg-white px-3.5 py-2.5">
                <span className="text-xs font-medium text-muted-foreground tabular-nums">
                  {zh
                    ? `已展開第 0–${revealedLayer} 層（共 ${maxLayer} 層）· 點每步右下角「再倒推一層」`
                    : `Layers 0–${revealedLayer} of ${maxLayer} · Click the card corner to step`}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={revealedLayer >= maxLayer}
                    onClick={() => {
                      setChipHoverId(null);
                      setCardHoverId(null);
                      setRevealedLayer(maxLayer);
                    }}
                    className="rounded border border-border bg-white px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-45"
                  >
                    {zh ? "展開完整倒推鏈" : "Reveal All"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setChipHoverId(null);
                      setCardHoverId(null);
                      setRevealedLayer(0);
                    }}
                    className="inline-flex items-center gap-1 rounded border border-border bg-white px-2 py-1 text-xs text-muted-foreground hover:bg-muted"
                  >
                    <RotateCcw className="size-3" aria-hidden="true" />
                    {zh ? "重置" : "Reset"}
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {layers.map(([layerNum, nodes]) => {
                  const hasBranches = nodes.some((n) => Boolean(n.branch));
                  const isFrontierLayer =
                    layerNum === revealedLayer && revealedLayer < maxLayer;
                  const hasOpenBranch = nodes.some((n) => n.kind !== "given");

                  return (
                    <div key={layerNum} className="space-y-2.5">
                      {layerNum > 0 ? (
                        <div className="flex items-center justify-center gap-2 text-xs font-medium text-muted-foreground">
                          <span className="h-px flex-1 bg-border" />
                          <span className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-2.5 py-0.5">
                            <ArrowDown className="size-3 text-[#dc2626]" aria-hidden="true" />
                            {zh
                              ? `倒推第 ${layerNum} 層：要得到上一步，需要先找`
                              : `Backward Layer ${layerNum}: to get the step above, find`}
                          </span>
                          <span className="h-px flex-1 bg-border" />
                        </div>
                      ) : null}

                      <div
                        className={cn(
                          "grid gap-3",
                          hasBranches && nodes.length > 1
                            ? "sm:grid-cols-2"
                            : "grid-cols-1",
                        )}
                      >
                        {nodes.map((node, nodeIndex) => {
                          const isGoal = node.kind === "goal";
                          const isGiven = node.kind === "given";
                          const showNextButton =
                            isFrontierLayer &&
                            (hasOpenBranch
                              ? node.kind !== "given"
                              : nodeIndex === nodes.length - 1);

                          return (
                            <article
                              key={node.id}
                              onMouseEnter={() => setCardHoverId(node.highlightId)}
                              onMouseLeave={() => setCardHoverId(null)}
                              className={cn(
                                "flex flex-col rounded-lg border p-3.5 transition-all",
                                isGoal
                                  ? "border-[#fecaca] bg-[#fef2f2]"
                                  : isGiven
                                    ? "border-emerald-300 bg-emerald-50/70"
                                    : "border-[#ddd6fe] bg-white hover:border-[#7c3aed]",
                              )}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span
                                  className={cn(
                                    "rounded px-2 py-0.5 text-[11px] font-semibold",
                                    isGoal
                                      ? "bg-[#dc2626] text-white"
                                      : isGiven
                                        ? "bg-emerald-600 text-white"
                                        : "bg-[#7c3aed] text-white",
                                  )}
                                >
                                  {isGoal
                                    ? zh
                                      ? "所求目標"
                                      : "Goal"
                                    : isGiven
                                      ? zh
                                        ? "✓ 已接通已知條件"
                                        : "✓ Reached Givens"
                                      : node.branch
                                        ? zh
                                          ? `倒推支線 ${node.branch}`
                                          : `Branch ${node.branch}`
                                        : zh
                                          ? "關鍵轉化"
                                          : "Key Subgoal"}
                                </span>

                                {node.unlockAuxOps?.length ? (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                                    <Sparkles className="size-3" aria-hidden="true" />
                                    {zh ? "已添輔助線到左圖" : "Aux line added"}
                                  </span>
                                ) : null}
                              </div>

                              <h3 className="font-heading mt-2 text-lg font-medium text-foreground">
                                <RichMathText text={node.targetExpr[locale]} />
                              </h3>
                              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                                <RichMathText text={node.questionPrompt[locale]} />
                              </p>
                              <p className="mt-2 text-sm leading-6 text-foreground">
                                <RichMathText text={node.move[locale]} />
                              </p>

                              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                                {node.reasonChips.map((chip) => (
                                  <ReasonChipButton
                                    key={chip.id}
                                    chip={chip}
                                    locale={locale}
                                    isActive={effectiveHighlightId === chip.highlightId}
                                    isPinned={pinnedHighlightId === chip.highlightId}
                                    onHover={() => setChipHoverId(chip.highlightId)}
                                    onLeave={() => setChipHoverId(null)}
                                    onTogglePin={() => togglePin(chip.highlightId)}
                                  />
                                ))}
                              </div>

                              {node.needsLabel || showNextButton ? (
                                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2.5">
                                  {node.needsLabel ? (
                                    <p className="min-w-0 flex-1 text-xs font-medium text-foreground/80">
                                      ⇒ <RichMathText text={node.needsLabel[locale]} />
                                    </p>
                                  ) : (
                                    <span />
                                  )}
                                  {showNextButton ? (
                                    <button
                                      type="button"
                                      onClick={(event) => {
                                        event.stopPropagation();
                                        setChipHoverId(null);
                                        setCardHoverId(null);
                                        setRevealedLayer((current) =>
                                          Math.min(maxLayer, current + 1),
                                        );
                                      }}
                                      className="ml-auto inline-flex shrink-0 items-center gap-1 rounded bg-[#dc2626] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#b91c1c]"
                                    >
                                      <ArrowDown className="size-3.5" aria-hidden="true" />
                                      {zh ? "再倒推一層" : "Next Layer"}
                                    </button>
                                  ) : null}
                                </div>
                              ) : null}
                            </article>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {revealedLayer >= maxLayer ? (
                <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3.5">
                  <div className="flex items-start gap-2 text-sm font-medium text-emerald-950">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                    <p>
                      {zh
                        ? "整條倒推鏈已經接通全部已知條件！現在把倒推路線反轉過來寫，就是最乾淨的順向計算。"
                        : "Every backward branch has reached the givens! Reversing this chain gives the clean forward proof."}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => enterStage("forward")}
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#111827] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#111827]/90"
                  >
                    {zh
                      ? "進入 ④ 順向計算與滿分步驟"
                      : "Go to ④ Forward Calculation"}
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              ) : null}
            </section>
          ) : null}

          {stage === "forward" ? (
            <section className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2 rounded-lg border border-[#ddd6fe] bg-[#f5f3ff] p-3.5 text-xs leading-6 text-[#4c1d95]">
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">
                    {zh
                      ? "從已知到所求：把剛才倒推的路徑反過來落筆"
                      : "From Givens to Goal: Reverse the Backward Path"}
                  </p>
                  <p className="mt-0.5">
                    {zh
                      ? "左圖保留直接資料（藍）與輔助線（紅）；訂選任何一步或理由膠囊，會把計出的數值（紫）持續疊留在圖上，不會取消上一步。"
                      : "Direct marks stay blue and aux lines stay red; pinning any step or pill keeps all computed values (purple) together on the figure."}
                  </p>
                </div>
                {pinnedForwardChipIds.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => setPinnedForwardChipIds([])}
                    className="shrink-0 rounded border border-[#ddd6fe] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#6d28d9] hover:bg-[#ede9fe]"
                  >
                    {zh
                      ? `清除全部訂選 (${pinnedForwardChipIds.length})`
                      : `Clear All (${pinnedForwardChipIds.length})`}
                  </button>
                ) : null}
              </div>

              {prototype.forwardSteps.map((step) => {
                const stepChipIds = step.reasonChips
                  .filter((chip) => Boolean(chip.derivedOverlay))
                  .map((chip) => chip.id);
                const hasPinnedInStep = stepChipIds.some((id) =>
                  pinnedForwardChipIds.includes(id),
                );
                const allPinnedInStep =
                  stepChipIds.length > 0 &&
                  stepChipIds.every((id) => pinnedForwardChipIds.includes(id));

                return (
                  <article
                    key={step.step}
                    onMouseEnter={() => setCardHoverId(step.highlightId)}
                    onMouseLeave={() => setCardHoverId(null)}
                    className={cn(
                      "rounded-lg border p-4 transition-colors",
                      hasPinnedInStep
                        ? "border-[#7c3aed] bg-[#f5f3ff]/35"
                        : "border-border bg-white hover:border-[#7c3aed]",
                    )}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="rounded bg-[#7c3aed] px-2 py-0.5 text-xs font-semibold text-white">
                          {zh ? `第 ${step.step} 步` : `Step ${step.step}`}
                        </span>
                        <h3 className="font-heading text-lg font-medium text-foreground">
                          <RichMathText text={step.title[locale]} />
                        </h3>
                      </div>

                      {stepChipIds.length > 0 ? (
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            toggleForwardStepPin(step);
                          }}
                          aria-pressed={allPinnedInStep}
                          className={cn(
                            "inline-flex shrink-0 items-center gap-1 rounded border px-2 py-1 text-[11px] font-semibold transition-colors",
                            allPinnedInStep
                              ? "border-[#7c3aed] bg-[#7c3aed] text-white"
                              : "border-[#ddd6fe] bg-[#f5f3ff] text-[#6d28d9] hover:bg-[#ede9fe]",
                          )}
                        >
                          <Pin className="size-3" aria-hidden="true" />
                          {allPinnedInStep
                            ? zh
                              ? "✓ 已留數值"
                              : "✓ Pinned"
                            : zh
                              ? "訂選數值"
                              : "Pin Values"}
                        </button>
                      ) : null}
                    </div>

                    <div className="step-prose mt-2.5 rounded border border-border/60 bg-muted/30 px-3 py-2 text-sm leading-7">
                      <StepProse tex={step.latex} />
                    </div>

                    <p className="mt-2 text-sm leading-6 text-foreground/90">
                      <RichMathText text={step.explanation[locale]} />
                    </p>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {step.reasonChips.map((chip) => (
                        <ReasonChipButton
                          key={chip.id}
                          chip={chip}
                          locale={locale}
                          isActive={effectiveHighlightId === chip.highlightId}
                          isPinned={pinnedForwardChipIds.includes(chip.id)}
                          onHover={() => setChipHoverId(chip.highlightId)}
                          onLeave={() => setChipHoverId(null)}
                          onTogglePin={() => toggleForwardChipPin(chip.id)}
                        />
                      ))}
                    </div>
                  </article>
                );
              })}

              <div className="rounded-lg border border-emerald-300 bg-emerald-50/70 p-3.5 text-sm leading-6">
                <p className="flex items-center gap-1.5 font-semibold text-emerald-950">
                  <Lightbulb className="size-4 text-emerald-700" aria-hidden="true" />
                  {zh ? "倒推思維 vs 落筆順序" : "Backward Thinking vs Forward Writing"}
                </p>
                <p className="mt-1 text-emerald-950/90">
                  <RichMathText text={prototype.takeaway[locale]} />
                </p>
              </div>

              <div className="rounded-lg border border-amber-300 bg-amber-50 p-3.5 text-sm leading-6">
                <p className="font-semibold text-amber-950">
                  {zh ? "常捉陷阱" : "Common Trap"}
                </p>
                <p className="mt-1 text-amber-950/90">
                  <RichMathText text={prototype.commonTrap[locale]} />
                </p>
              </div>

              <details className="rounded-lg border border-border bg-white p-3.5 text-sm">
                <summary className="cursor-pointer font-semibold text-foreground">
                  {zh ? "四個選項快核（為什麼 A/B/C/D 對或錯）" : "Distractor Check (A/B/C/D)"}
                </summary>
                <ul className="mt-3 space-y-2.5">
                  {prototype.distractors.map((item) => (
                    <li
                      key={item.choice}
                      className={cn(
                        "rounded border p-2.5 leading-6",
                        item.choice === answerLetter
                          ? "border-emerald-300 bg-emerald-50/60"
                          : "border-border/70 bg-muted/20",
                      )}
                    >
                      <p className="font-medium">
                        <span className="mr-1.5 font-bold">{item.choice}.</span>
                        <RichMathText text={item.why[locale]} />
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {zh ? "快核：" : "Quick check: "}
                        <RichMathText text={item.check[locale]} />
                      </p>
                    </li>
                  ))}
                </ul>
              </details>
            </section>
          ) : null}
        </section>
      </div>
    </div>
  );
}
