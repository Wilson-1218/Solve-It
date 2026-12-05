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
import { LabFigureCanvas } from "@/components/lab-figure-canvas";
import { PaperStem } from "@/components/bank-stem";
import { useLocale } from "@/components/locale-provider";
import { RichMathText, StepProse } from "@/components/rich-math-text";
import type { BankQuestion } from "@/lib/bank/types";
import { LAB_PROTOTYPES } from "@/lib/lab/prototypes";
import type {
  LabBackwardNode,
  LabPrototype,
  LabReasonChip,
} from "@/lib/lab/types";
import { cn } from "@/lib/utils";

type Stage = "translate" | "backward" | "forward";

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
      onClick={onTogglePin}
      aria-pressed={isPinned}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-all",
        isPinned
          ? "border-[#dc2626] bg-[#dc2626] text-white shadow-xs"
          : isActive
            ? "border-[#2563eb] bg-[#eff6ff] text-[#1d4ed8] ring-1 ring-[#2563eb]/40"
            : "border-[#cbd5e1] bg-white text-foreground hover:border-[#2563eb] hover:bg-[#eff6ff]/70",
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
  const [stage, setStage] = useState<Stage>("translate");
  const [markedIds, setMarkedIds] = useState<string[]>([]);
  const [revealedLayer, setRevealedLayer] = useState(1);
  const [chipHoverId, setChipHoverId] = useState<string | null>(null);
  const [cardHoverId, setCardHoverId] = useState<string | null>(null);
  const [pinnedHighlightId, setPinnedHighlightId] = useState<string | null>(null);
  const [hoveredTranslationId, setHoveredTranslationId] = useState<string | null>(null);
  const [pickedChoice, setPickedChoice] = useState<string | null>(null);

  const prototype: LabPrototype = LAB_PROTOTYPES[protoIndex] || LAB_PROTOTYPES[0];
  const question = questions[prototype.questionId];

  const maxLayer = useMemo(
    () => Math.max(0, ...prototype.backwardNodes.map((node) => node.layer)),
    [prototype],
  );

  const allMarkableIds = useMemo(
    () =>
      prototype.translations
        .filter((item) => item.markOps && item.markOps.length > 0)
        .map((item) => item.id),
    [prototype],
  );

  const allPossibleMarkOps = useMemo(() => {
    const tOps = prototype.translations.flatMap((item) => item.markOps || []);
    const auxOps = prototype.backwardNodes.flatMap((node) => node.unlockAuxOps || []);
    return [...tOps, ...auxOps];
  }, [prototype]);

  const activeMarkOps = useMemo(() => {
    const tOps = prototype.translations
      .filter((item) => markedIds.includes(item.id))
      .flatMap((item) => item.markOps || []);
    const auxOps =
      stage === "translate"
        ? []
        : prototype.backwardNodes
            .filter(
              (node) =>
                node.unlockAuxOps?.length &&
                (stage === "forward" || node.layer <= revealedLayer),
            )
            .flatMap((node) => node.unlockAuxOps || []);
    return [...tOps, ...auxOps];
  }, [prototype, markedIds, stage, revealedLayer]);

  const effectiveHighlightId = chipHoverId ?? pinnedHighlightId ?? cardHoverId;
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
    setStage("translate");
    setMarkedIds([]);
    setRevealedLayer(1);
    setChipHoverId(null);
    setCardHoverId(null);
    setPinnedHighlightId(null);
    setHoveredTranslationId(null);
    setPickedChoice(null);
  }

  function toggleMark(id: string) {
    setMarkedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function togglePin(highlightId: string) {
    setPinnedHighlightId((current) => (current === highlightId ? null : highlightId));
  }

  function goToBackward() {
    setStage("backward");
    setRevealedLayer((current) => Math.max(1, current));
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
    <div className="mx-auto max-w-6xl px-4 py-6 sm:py-8">
      <header className="border-b border-border/70 pb-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-semibold tracking-wider text-primary uppercase">
              {zh
                ? "Solve-It 教學思維實驗室 · /lab 原型"
                : "Solve-It Pedagogy Lab · /lab Prototype"}
            </p>
            <h1 className="font-heading mt-1 text-3xl font-medium tracking-tight sm:text-4xl">
              {zh
                ? "審題翻譯 → 從所求倒推 ＋ 理由懸停高亮圖形"
                : "Cue Translation → Goal-Backward Reasoning + Hover-Linked Geometry"}
            </h1>
          </div>
          <span className="rounded-full border border-border bg-white px-3 py-1 text-xs text-muted-foreground">
            {zh ? "2 道 2026 DSE MC 原型" : "2 × 2026 DSE MC Prototypes"}
          </span>
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
          {zh
            ? "不靠背套路！先逐句翻譯題目條件並標上圖形，再從「所求目標」一路倒推直到接通已知條件；把滑鼠移到任何幾何理由或條件膠囊上，左邊圖形會同步高亮。"
            : "No rote steps: first translate every condition onto the diagram, then reason backwards from the goal until you hit the givens. Hover any reason pill to illuminate its exact geometry on the left."}
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {LAB_PROTOTYPES.map((item, idx) => {
            const active = idx === protoIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectPrototype(idx)}
                className={cn(
                  "sketch flex flex-col items-start gap-1 px-4 py-3 text-left transition-colors",
                  active
                    ? "bg-white ring-2 ring-[#111827]"
                    : "bg-white/60 opacity-85 hover:bg-white hover:opacity-100",
                )}
              >
                <span className="text-xs font-semibold text-primary">
                  {item.badge[locale]}
                </span>
                <span className="text-sm font-semibold text-foreground sm:text-base">
                  <RichMathText text={item.title[locale]} />
                </span>
                <span className="text-xs text-muted-foreground">
                  {item.topicTag[locale]}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <section className="min-w-0 lg:sticky lg:top-20 lg:col-span-6 lg:self-start">
          <LabFigureCanvas
            key={prototype.id}
            templateOps={question.figure?.ops || []}
            allPossibleMarkOps={allPossibleMarkOps}
            activeMarkOps={activeMarkOps}
            activeHighlight={activeHighlight}
            isPinned={Boolean(pinnedHighlightId)}
            onClearPin={() => setPinnedHighlightId(null)}
            locale={locale}
          />
          <p className="mt-2 px-1 text-xs leading-5 text-muted-foreground">
            <RichMathText text={prototype.summary[locale]} />
          </p>
        </section>

        <section className="min-w-0 space-y-5 lg:col-span-6">
          <article className="sketch p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>
                {question.year} {question.paper} Q{question.qNo} · Section{" "}
                {question.section}
              </span>
              <span>
                {zh
                  ? "滑鼠移過螢光條件句可看對應圖形"
                  : "Hover highlighted stem phrases to inspect figure"}
              </span>
            </div>

            <div className="mt-3 text-base leading-8 text-foreground">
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
                          ? "bg-[#dbeafe] text-[#1e40af]"
                          : "bg-[#eff6ff] underline decoration-[#2563eb]/45 decoration-dotted underline-offset-4 hover:bg-[#dbeafe]",
                    )}
                  >
                    <RichMathText text={seg.text[locale]} />
                  </span>
                );
              })}
            </div>

            {question.choices?.length ? (
              <div className="mt-4">
                <ul className="grid gap-2 sm:grid-cols-2">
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
                            "w-full rounded border px-3 py-2 text-left text-sm transition-colors",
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
                      "mt-3 rounded border p-2.5 text-xs leading-5",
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
            className="grid grid-cols-3 gap-2"
          >
            {(
              [
                {
                  id: "translate",
                  zhLabel: "① 審題翻譯",
                  enLabel: "① Translate",
                },
                {
                  id: "backward",
                  zhLabel: "② 從所求倒推",
                  enLabel: "② Work Backwards",
                },
                {
                  id: "forward",
                  zhLabel: "③ 順向計算",
                  enLabel: "③ Solve Forwards",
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
                  onClick={() => {
                    setChipHoverId(null);
                    setCardHoverId(null);
                    if (tab.id === "backward") goToBackward();
                    else setStage(tab.id);
                  }}
                  className={cn(
                    "rounded-lg border px-2.5 py-2.5 text-center text-xs font-semibold transition-all sm:text-sm",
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

          {stage === "translate" ? (
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-border/70 bg-white/80 px-3 py-2">
                <p className="text-xs font-medium text-muted-foreground">
                  {zh
                    ? "把每句題文轉成「幾何武器」，再標到圖上"
                    : "Turn each stem cue into a geometric tool and mark it"}
                </p>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setMarkedIds(allMarkableIds)}
                    className="rounded border border-[#2563eb]/40 bg-[#eff6ff] px-2.5 py-1 text-xs font-medium text-[#1d4ed8] hover:bg-[#dbeafe]"
                  >
                    {zh ? "一鍵標齊已知" : "Mark All Givens"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMarkedIds([])}
                    className="rounded border border-border bg-white px-2 py-1 text-xs text-muted-foreground hover:bg-muted"
                  >
                    {zh ? "清除" : "Clear"}
                  </button>
                </div>
              </div>

              {prototype.translations.map((item, idx) => {
                const hasMarks = Boolean(item.markOps && item.markOps.length > 0);
                const isMarked = markedIds.includes(item.id);
                const isLinkedHover = hoveredTranslationId === item.id;
                return (
                  <article
                    key={item.id}
                    onMouseEnter={() => setCardHoverId(item.highlightId)}
                    onMouseLeave={() => setCardHoverId(null)}
                    className={cn(
                      "rounded-lg border bg-white p-3.5 transition-all",
                      isLinkedHover
                        ? "border-[#2563eb] ring-2 ring-[#2563eb]/25"
                        : "border-border/80 hover:border-[#2563eb]/60",
                    )}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <span className="text-xs font-semibold text-primary">
                        {zh ? `線索 ${idx + 1}` : `Cue ${idx + 1}`}
                      </span>
                      {hasMarks ? (
                        <button
                          type="button"
                          onClick={() => toggleMark(item.id)}
                          className={cn(
                            "rounded border px-2.5 py-0.5 text-xs font-medium transition-colors",
                            isMarked
                              ? "border-emerald-600 bg-emerald-50 text-emerald-800"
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
                      ) : null}
                    </div>

                    <p className="mt-1.5 text-sm font-semibold text-foreground">
                      <RichMathText text={item.cue[locale]} />
                    </p>
                    <p className="mt-1.5 text-sm leading-6 text-foreground/90">
                      <span className="mr-1.5 rounded bg-[#eff6ff] px-1.5 py-0.5 text-xs font-semibold text-[#1d4ed8]">
                        {zh ? "翻譯" : "Means"}
                      </span>
                      <RichMathText text={item.translation[locale]} />
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {zh ? "圖上動作：" : "On figure: "}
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
                onClick={() => {
                  setChipHoverId(null);
                  setCardHoverId(null);
                  goToBackward();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#111827] px-4 py-3 text-sm font-semibold text-white hover:bg-[#111827]/90"
              >
                {zh
                  ? "條件已翻譯完成 → 進入 ② 從所求倒推"
                  : "Cues Translated → Go to ② Work Backwards"}
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </section>
          ) : null}

          {stage === "backward" ? (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/80 bg-white px-3.5 py-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={revealedLayer >= maxLayer}
                    onClick={() =>
                      setRevealedLayer((current) => Math.min(maxLayer, current + 1))
                    }
                    className="inline-flex items-center gap-1 rounded bg-[#dc2626] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#b91c1c] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <ArrowDown className="size-3.5" aria-hidden="true" />
                    {zh ? "再倒推一層" : "Next Backward Step"}
                  </button>
                  <button
                    type="button"
                    disabled={revealedLayer >= maxLayer}
                    onClick={() => setRevealedLayer(maxLayer)}
                    className="rounded border border-border bg-white px-2.5 py-1.5 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-45"
                  >
                    {zh ? "展開完整倒推鏈" : "Reveal Full Chain"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRevealedLayer(1)}
                    className="inline-flex items-center gap-1 rounded border border-border bg-white px-2 py-1.5 text-xs text-muted-foreground hover:bg-muted"
                  >
                    <RotateCcw className="size-3" aria-hidden="true" />
                    {zh ? "重置" : "Reset"}
                  </button>
                </div>
                <span className="text-xs font-medium text-muted-foreground tabular-nums">
                  {zh
                    ? `已展開第 0–${revealedLayer} 層（共 ${maxLayer} 層）`
                    : `Layers 0–${revealedLayer} of ${maxLayer}`}
                </span>
              </div>

              <div className="space-y-3">
                {layers.map(([layerNum, nodes]) => {
                  const hasBranches = nodes.some((n) => Boolean(n.branch));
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
                        {nodes.map((node) => {
                          const isGoal = node.kind === "goal";
                          const isGiven = node.kind === "given";
                          return (
                            <article
                              key={node.id}
                              onMouseEnter={() => setCardHoverId(node.highlightId)}
                              onMouseLeave={() => setCardHoverId(null)}
                              className={cn(
                                "rounded-lg border p-3.5 transition-all",
                                isGoal
                                  ? "border-[#fecaca] bg-[#fef2f2]"
                                  : isGiven
                                    ? "border-emerald-300 bg-emerald-50/70"
                                    : "border-[#bfdbfe] bg-white hover:border-[#2563eb]",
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
                                        : "bg-[#2563eb] text-white",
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

                              {node.needsLabel ? (
                                <p className="mt-2.5 border-t border-border/60 pt-2 text-xs font-medium text-foreground/80">
                                  ⇒ <RichMathText text={node.needsLabel[locale]} />
                                </p>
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
                    onClick={() => {
                      setChipHoverId(null);
                      setCardHoverId(null);
                      setStage("forward");
                    }}
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#111827] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#111827]/90"
                  >
                    {zh
                      ? "進入 ③ 順向計算與滿分步驟"
                      : "Go to ③ Forward Calculation"}
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              ) : null}
            </section>
          ) : null}

          {stage === "forward" ? (
            <section className="space-y-4">
              <div className="rounded-lg border border-[#bfdbfe] bg-[#eff6ff] p-3.5 text-xs leading-6 text-[#1e3a8a]">
                <p className="font-semibold">
                  {zh
                    ? "從已知到所求：把剛才倒推的路徑反過來落筆"
                    : "From Givens to Goal: Reverse the Backward Path"}
                </p>
                <p className="mt-0.5">
                  {zh
                    ? "懸停或點擊每一步的理由膠囊，對照圖形核對每個角度／面積為什麼成立。"
                    : "Hover or click each step's reason pills to verify every equality on the figure."}
                </p>
              </div>

              {prototype.forwardSteps.map((step) => (
                <article
                  key={step.step}
                  onMouseEnter={() => setCardHoverId(step.highlightId)}
                  onMouseLeave={() => setCardHoverId(null)}
                  className="rounded-lg border border-border bg-white p-4 transition-colors hover:border-[#2563eb]"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="rounded bg-[#2563eb] px-2 py-0.5 text-xs font-semibold text-white">
                      {zh ? `第 ${step.step} 步` : `Step ${step.step}`}
                    </span>
                    <h3 className="font-heading text-lg font-medium text-foreground">
                      <RichMathText text={step.title[locale]} />
                    </h3>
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
                        isPinned={pinnedHighlightId === chip.highlightId}
                        onHover={() => setChipHoverId(chip.highlightId)}
                        onLeave={() => setChipHoverId(null)}
                        onTogglePin={() => togglePin(chip.highlightId)}
                      />
                    ))}
                  </div>
                </article>
              ))}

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
