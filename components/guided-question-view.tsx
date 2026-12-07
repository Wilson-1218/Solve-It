"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Eye,
  Lightbulb,
  Lock,
  Pin,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  LabFigureCanvas,
  type PersistentOverlayItem,
} from "@/components/lab-figure-canvas";
import { OfficialMarkingPanel } from "@/components/official-marking-panel";
import { PaperStem } from "@/components/bank-stem";
import { useLocale } from "@/components/locale-provider";
import { RichMathText, StepProse } from "@/components/rich-math-text";
import type { BankQuestion } from "@/lib/bank/types";
import { resolveCardProofReasons } from "@/lib/lab/geometry-reasons";
import {
  buildStage3ReasoningBanner,
  extractAllowedGivenNumbers,
  type GuidedStage,
} from "@/lib/lab/highlight-sanitize";
import type {
  DirectMarkKind,
  GeometryProofReason,
  LabBackwardNode,
  LabForwardStep,
  LabPrototype,
  LabReasonChip,
} from "@/lib/lab/types";
import { cn } from "@/lib/utils";

type Stage = GuidedStage;

function CardStepperBar({
  currentIndex,
  total,
  hasLocked,
  onPrev,
  onNext,
  onUnlock,
  zh,
}: {
  currentIndex: number;
  total: number;
  hasLocked: boolean;
  onPrev: () => void;
  onNext: () => void;
  onUnlock: () => void;
  zh: boolean;
}) {
  if (total === 0) return null;
  return (
    <div
      data-testid="card-stepper-bar"
      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/80 bg-white px-3 py-1.5 text-xs"
    >
      <span className="text-[11px] text-muted-foreground">
        {hasLocked
          ? zh
            ? `已鎖定第 ${currentIndex + 1} / ${total} 張 · 可按 ↑↓ 鍵切換或再點卡片解鎖`
            : `Locked ${currentIndex + 1} / ${total} · Use ↑↓ keys or click card to unlock`
          : zh
            ? "點選任何卡片可鎖定左圖聚焦 · 或按 ↑↓ 逐步檢視"
            : "Click any card to lock spotlight focus · or use ↑↓ keys"}
      </span>
      <div className="flex items-center gap-1">
        {hasLocked ? (
          <button
            type="button"
            onClick={onUnlock}
            className="rounded border border-border bg-white px-2 py-0.5 text-[11px] text-muted-foreground hover:bg-muted"
          >
            {zh ? "解鎖" : "Unlock"}
          </button>
        ) : null}
        <button
          type="button"
          data-testid="card-step-prev"
          onClick={onPrev}
          disabled={total <= 1 && hasLocked}
          className="inline-flex items-center gap-0.5 rounded border border-border bg-white px-2 py-0.5 text-[11px] font-medium text-foreground hover:bg-muted disabled:opacity-40"
          title={zh ? "上一張卡片 (↑)" : "Previous card (↑)"}
        >
          <ChevronUp className="size-3.5" aria-hidden="true" />
          {zh ? "上一張" : "Prev"}
        </button>
        <button
          type="button"
          data-testid="card-step-next"
          onClick={onNext}
          disabled={total <= 1 && hasLocked}
          className="inline-flex items-center gap-0.5 rounded border border-border bg-white px-2 py-0.5 text-[11px] font-medium text-foreground hover:bg-muted disabled:opacity-40"
          title={zh ? "下一張卡片 (↓)" : "Next card (↓)"}
        >
          {zh ? "下一張" : "Next"}
          <ChevronDown className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

const DIRECT_KIND_STYLE: Record<DirectMarkKind, string> = {
  parallel: "bg-[#eff6ff] text-[#1d4ed8] border-[#bfdbfe]",
  angle: "bg-amber-50 text-amber-800 border-amber-200",
  ratio: "bg-indigo-50 text-indigo-800 border-indigo-200",
  area: "bg-emerald-50 text-emerald-800 border-emerald-200",
  rightAngle: "bg-sky-50 text-sky-800 border-sky-200",
  equal: "bg-teal-50 text-teal-800 border-teal-200",
  target: "bg-[#fef2f2] text-[#b91c1c] border-[#fecaca]",
};

function ProofReasonStrip({ reasons }: { reasons: GeometryProofReason[] }) {
  if (reasons.length === 0) return null;
  return (
    <div
      data-testid="card-proof-reasons"
      className="mt-2 flex flex-wrap items-center gap-1.5 rounded-md border border-slate-200/90 bg-slate-50/85 px-2.5 py-1.5 text-[11px]"
    >
      <span className="font-semibold text-slate-500">幾何理由 EN</span>
      {reasons.map((reason) => (
        <span
          key={`${reason.id}-${reason.en}`}
          className="inline-flex flex-wrap items-baseline gap-1 rounded border border-slate-200 bg-white px-2 py-0.5 leading-4"
        >
          <span className="font-medium text-slate-800">{reason.zh}</span>
          <span className="text-slate-400" aria-hidden="true">
            ·
          </span>
          <span lang="en" className="font-mono text-[10.5px] font-medium text-indigo-700">
            {reason.en}
          </span>
        </span>
      ))}
    </div>
  );
}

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

export function GuidedQuestionView({
  prototype,
  question,
  showOfficialMarkingToggle = false,
  pickedChoice: controlledPickedChoice,
  initialPickedChoice = null,
  onPickChoice,
}: {
  prototype: LabPrototype;
  question: BankQuestion;
  showOfficialMarkingToggle?: boolean;
  pickedChoice?: string | null;
  initialPickedChoice?: string | null;
  onPickChoice?: (label: string) => void;
}) {
  const { locale, questionLocale, setQuestionLocale } = useLocale();
  const zh = locale === "zh-HK";
  const qZh = questionLocale === "zh-HK";

  const [stage, setStage] = useState<Stage>("mark");
  const [markedDirectIds, setMarkedDirectIds] = useState<string[]>([]);
  const [revealedLayer, setRevealedLayer] = useState(0);
  const [chipHoverId, setChipHoverId] = useState<string | null>(null);
  const [cardHoverId, setCardHoverId] = useState<string | null>(null);
  const [hoveredBackwardNodeId, setHoveredBackwardNodeId] = useState<string | null>(null);
  const [pinnedHighlightId, setPinnedHighlightId] = useState<string | null>(null);
  const [lockedCardKey, setLockedCardKey] = useState<string | null>(null);
  const [pinnedForwardChipIds, setPinnedForwardChipIds] = useState<string[]>([]);
  const [hoveredTranslationId, setHoveredTranslationId] = useState<string | null>(null);
  const [progressiveHints, setProgressiveHints] = useState(true);
  const [hintLevelByNodeId, setHintLevelByNodeId] = useState<Record<string, 0 | 1 | 2>>({});
  const [localPickedChoice, setLocalPickedChoice] = useState<string | null>(
    () => initialPickedChoice,
  );
  const pickedChoice =
    controlledPickedChoice !== undefined ? controlledPickedChoice : localPickedChoice;
  const rightPaneRef = useRef<HTMLElement>(null);

  const allowedGivenNumbers = useMemo(
    () =>
      extractAllowedGivenNumbers(prototype.directMarks, [
        question.stem,
        question.stemZh,
      ]),
    [prototype.directMarks, question.stem, question.stemZh],
  );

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

  const auxSegmentCount = useMemo(
    () => auxOps.filter((op) => op.op === "addSegment").length,
    [auxOps],
  );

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

  const visibleBackwardNodes = useMemo(
    () => layers.flatMap(([, nodes]) => nodes),
    [layers],
  );

  const stageCards = useMemo(() => {
    if (stage === "translate") {
      return prototype.translations.map((item) => ({
        cardKey: `t:${item.id}`,
        highlightId: item.highlightId,
      }));
    }
    if (stage === "backward") {
      return visibleBackwardNodes.map((node) => ({
        cardKey: `b:${node.id}`,
        highlightId: node.highlightId,
      }));
    }
    if (stage === "forward") {
      return prototype.forwardSteps.map((step) => ({
        cardKey: `f:${step.step}`,
        highlightId: step.highlightId,
      }));
    }
    return [];
  }, [stage, prototype.translations, prototype.forwardSteps, visibleBackwardNodes]);

  const lockedCardIndex = useMemo(
    () => (lockedCardKey ? stageCards.findIndex((c) => c.cardKey === lockedCardKey) : -1),
    [stageCards, lockedCardKey],
  );

  const lockedCardHighlightId =
    lockedCardIndex >= 0 ? stageCards[lockedCardIndex].highlightId : null;

  const effectiveHighlightId =
    stage === "forward"
      ? chipHoverId ?? cardHoverId ?? lockedCardHighlightId
      : chipHoverId ?? cardHoverId ?? pinnedHighlightId ?? lockedCardHighlightId;
  const activeHighlight = effectiveHighlightId
    ? prototype.highlights[effectiveHighlightId] || null
    : null;

  const getNodeHintLevel = useCallback(
    (node: LabBackwardNode): 0 | 1 | 2 => {
      if (!progressiveHints || node.kind === "given") return 2;
      return hintLevelByNodeId[node.id] ?? 0;
    },
    [progressiveHints, hintLevelByNodeId],
  );

  const activeBackwardNode = useMemo(() => {
    if (stage !== "backward") return null;
    if (hoveredBackwardNodeId) {
      return visibleBackwardNodes.find((n) => n.id === hoveredBackwardNodeId) || null;
    }
    if (lockedCardKey?.startsWith("b:")) {
      const id = lockedCardKey.slice(2);
      return visibleBackwardNodes.find((n) => n.id === id) || null;
    }
    if (effectiveHighlightId) {
      return (
        visibleBackwardNodes.find(
          (n) =>
            n.highlightId === effectiveHighlightId ||
            n.reasonChips.some((c) => c.highlightId === effectiveHighlightId),
        ) || null
      );
    }
    return null;
  }, [stage, hoveredBackwardNodeId, lockedCardKey, effectiveHighlightId, visibleBackwardNodes]);

  const reasoningBanner = useMemo(() => {
    if (!activeBackwardNode) return null;
    const proofReasons = resolveCardProofReasons({
      proofReasons: activeBackwardNode.proofReasons,
      texts: [
        activeBackwardNode.targetExpr["zh-HK"],
        activeBackwardNode.move["zh-HK"],
        ...activeBackwardNode.reasonChips.map((c) => c.label["zh-HK"]),
      ],
    });
    return buildStage3ReasoningBanner({
      node: activeBackwardNode,
      proofReasons,
      locale,
      allowedGivenNumbers,
      hintLevel: getNodeHintLevel(activeBackwardNode),
    });
  }, [activeBackwardNode, locale, allowedGivenNumbers, getNodeHintLevel]);

  const scrollCardIntoView = useCallback((cardKey: string) => {
    const pane = rightPaneRef.current;
    if (!pane) return;
    const target = pane.querySelector<HTMLElement>(`[data-card-key="${cardKey}"]`);
    target?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, []);

  const stepCard = useCallback(
    (delta: -1 | 1) => {
      if (stageCards.length === 0) return;
      const nextIndex =
        lockedCardIndex < 0
          ? delta > 0
            ? 0
            : stageCards.length - 1
          : (lockedCardIndex + delta + stageCards.length) % stageCards.length;
      const nextKey = stageCards[nextIndex].cardKey;
      setPinnedHighlightId(null);
      setCardHoverId(null);
      setChipHoverId(null);
      setLockedCardKey(nextKey);
      scrollCardIntoView(nextKey);
    },
    [stageCards, lockedCardIndex, scrollCardIntoView],
  );

  useEffect(() => {
    if (stageCards.length === 0) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        stepCard(1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        stepCard(-1);
      } else if (event.key === "Escape" && (lockedCardKey || pinnedHighlightId)) {
        setLockedCardKey(null);
        setPinnedHighlightId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stageCards.length, stepCard, lockedCardKey, pinnedHighlightId]);

  function toggleDirectMark(id: string) {
    setMarkedDirectIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function toggleCardLock(cardKey: string) {
    setPinnedHighlightId(null);
    setLockedCardKey((current) => (current === cardKey ? null : cardKey));
  }

  function togglePin(highlightId: string) {
    setLockedCardKey(null);
    setPinnedHighlightId((current) => (current === highlightId ? null : highlightId));
  }

  function setNodeHintLevel(nodeId: string, level: 0 | 1 | 2) {
    setHintLevelByNodeId((current) => ({
      ...current,
      [nodeId]: level,
    }));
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
    setHoveredBackwardNodeId(null);
    setPinnedHighlightId(null);
    setLockedCardKey(null);
    if (next !== "mark") {
      setMarkedDirectIds(allDirectIds);
    }
    setStage(next);
  }

  const choices =
    qZh && question.choicesZh?.length ? question.choicesZh : question.choices || [];
  const answerLetter = (question.answer || "").replace(/[^A-D]/gi, "").toUpperCase();
  const pickedLetter = pickedChoice?.replace(/[^A-D]/gi, "").toUpperCase() || "";
  const matchedDistractor = prototype.distractors.find(
    (item) => item.choice.toUpperCase() === pickedLetter,
  );
  const sectionLabel = qZh
    ? question.sectionZh || question.section
    : `Section ${question.section}`;

  return (
    <div className="lab-split-pane mt-2 grid grid-cols-1 items-start gap-6 md:mt-0 md:min-h-0 md:flex-1 md:grid-cols-12 md:grid-rows-[minmax(0,1fr)] md:items-stretch md:overflow-hidden xl:gap-8">
      <section className="min-w-0 md:col-span-7 md:flex md:min-h-0 md:flex-col md:overflow-hidden md:pb-10">
        <LabFigureCanvas
          key={prototype.id}
          templateOps={question.figure?.ops || []}
          allPossibleMarkOps={allPossibleMarkOps}
          activeMarkOps={auxOps}
          persistentItems={allPersistentItems}
          directMarkCount={allPersistentItems.length}
          auxLineCount={auxSegmentCount}
          activeHighlight={activeHighlight}
          stage={stage}
          allowedGivenNumbers={allowedGivenNumbers}
          reasoningBanner={reasoningBanner}
          isPinned={
            stage === "forward"
              ? pinnedForwardChipIds.length > 0 || Boolean(lockedCardKey)
              : Boolean(pinnedHighlightId || lockedCardKey)
          }
          onClearPin={() => {
            setLockedCardKey(null);
            if (stage === "forward") {
              setPinnedForwardChipIds([]);
            } else {
              setPinnedHighlightId(null);
            }
          }}
          locale={locale}
        />
      </section>

      <section
        ref={rightPaneRef}
        data-lab-scroll-pane="true"
        className="min-w-0 space-y-4 md:col-span-5 md:min-h-0 md:overflow-y-auto md:overscroll-contain md:pr-2 md:pb-14"
      >
        <article className="sketch p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-medium text-foreground">
                {question.year} {question.paper} Q{question.qNo} · {sectionLabel}
              </span>
              {zh ? (
                <span
                  role="group"
                  aria-label="題目語言"
                  className="inline-flex items-center overflow-hidden rounded border border-border bg-white text-[11px] font-medium"
                >
                  <button
                    type="button"
                    data-testid="question-lang-zh"
                    aria-pressed={questionLocale === "zh-HK"}
                    onClick={() => setQuestionLocale("zh-HK")}
                    className={cn(
                      "px-1.5 py-0.5 transition-colors",
                      questionLocale === "zh-HK"
                        ? "bg-[#111827] text-white"
                        : "text-muted-foreground hover:bg-muted",
                    )}
                  >
                    中文題
                  </button>
                  <button
                    type="button"
                    data-testid="question-lang-en"
                    aria-pressed={questionLocale === "en"}
                    onClick={() => setQuestionLocale("en")}
                    className={cn(
                      "px-1.5 py-0.5 transition-colors",
                      questionLocale === "en"
                        ? "bg-[#111827] text-white"
                        : "text-muted-foreground hover:bg-muted",
                    )}
                  >
                    英文題
                  </button>
                </span>
              ) : null}
            </div>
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
                return <RichMathText key={idx} text={seg.text[questionLocale]} />;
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
                  <RichMathText text={seg.text[questionLocale]} />
                </span>
              );
            })}
          </div>

          {choices.length > 0 ? (
            <div className="mt-3.5">
              <ul className="grid grid-cols-2 gap-2">
                {choices.map((choice) => {
                  const letter = choice.label.replace(/[^A-D]/gi, "").toUpperCase();
                  const picked = pickedLetter === letter;
                  const right = picked && letter === answerLetter;
                  const wrong = picked && letter !== answerLetter;
                  return (
                    <li key={choice.label}>
                      <button
                        type="button"
                        onClick={() => {
                          setLocalPickedChoice(choice.label);
                          onPickChoice?.(choice.label);
                        }}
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
                    <RichMathText text={item.stemFact[questionLocale]} />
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

            <CardStepperBar
              currentIndex={lockedCardIndex}
              total={stageCards.length}
              hasLocked={lockedCardIndex >= 0}
              onPrev={() => stepCard(-1)}
              onNext={() => stepCard(1)}
              onUnlock={() => setLockedCardKey(null)}
              zh={zh}
            />

            {prototype.translations.map((item, idx) => {
              const cardKey = `t:${item.id}`;
              const isLocked = lockedCardKey === cardKey;
              const isLinkedHover = hoveredTranslationId === item.id;
              return (
                <article
                  key={item.id}
                  data-card-key={cardKey}
                  data-card-locked={isLocked ? "true" : "false"}
                  onClick={() => toggleCardLock(cardKey)}
                  onMouseEnter={() => setCardHoverId(item.highlightId)}
                  onMouseLeave={() => setCardHoverId(null)}
                  className={cn(
                    "cursor-pointer rounded-lg border bg-white p-3.5 transition-all",
                    isLocked
                      ? "border-indigo-600 bg-indigo-50/25 ring-2 ring-indigo-500/25"
                      : isLinkedHover
                        ? "border-indigo-500 ring-2 ring-indigo-500/20"
                        : "border-border/80 hover:border-indigo-400",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-indigo-700">
                      {zh ? `線索 ${idx + 1}` : `Cue ${idx + 1}`}
                    </span>
                    {isLocked ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-indigo-600 px-2 py-0.5 text-[10.5px] font-semibold text-white">
                        <Lock className="size-2.5" aria-hidden="true" />
                        {zh ? "已鎖定聚焦" : "Locked"}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-1 text-sm font-semibold text-foreground">
                    <RichMathText text={item.cue[questionLocale]} />
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-foreground/90">
                    <span className="mr-1.5 rounded bg-indigo-50 px-1.5 py-0.5 text-xs font-semibold text-indigo-700">
                      {zh ? "翻譯" : "Means"}
                    </span>
                    <RichMathText text={item.translation[locale]} />
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {zh ? "看圖配合：" : "On figure: "}
                    <RichMathText text={item.figureAction[locale]} />
                  </p>

                  {zh ? (
                    <ProofReasonStrip
                      reasons={resolveCardProofReasons({
                        proofReasons: item.proofReasons,
                        texts: [
                          item.cue["zh-HK"],
                          item.translation["zh-HK"],
                          ...item.reasonChips.map((c) => c.label["zh-HK"]),
                        ],
                      })}
                    />
                  ) : null}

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
          <section className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/80 bg-white px-3.5 py-2.5">
              <span className="text-xs font-medium text-muted-foreground tabular-nums">
                {zh
                  ? `已展開第 0–${revealedLayer} 層（共 ${maxLayer} 層）· 點每步右下角「再倒推一層」`
                  : `Layers 0–${revealedLayer} of ${maxLayer} · Click the card corner to step`}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  data-testid="stage3-hint-mode-toggle"
                  aria-pressed={progressiveHints}
                  onClick={() => setProgressiveHints((v) => !v)}
                  className={cn(
                    "inline-flex items-center gap-1 rounded border px-2 py-1 text-xs font-medium transition-colors",
                    progressiveHints
                      ? "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100/80"
                      : "border-border bg-white text-muted-foreground hover:bg-muted",
                  )}
                  title={
                    zh
                      ? "開啟後每張倒推卡先問「用哪條定理」，再逐步揭曉依據"
                      : "When on, each card reveals theorem first and basis second"
                  }
                >
                  <Lightbulb className="size-3" aria-hidden="true" />
                  {progressiveHints
                    ? zh
                      ? "逐層提示：開"
                      : "Hints: On"
                    : zh
                      ? "全部直出"
                      : "Show All"}
                </button>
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
                    setHoveredBackwardNodeId(null);
                    setLockedCardKey(null);
                    setHintLevelByNodeId({});
                    setRevealedLayer(0);
                  }}
                  className="inline-flex items-center gap-1 rounded border border-border bg-white px-2 py-1 text-xs text-muted-foreground hover:bg-muted"
                >
                  <RotateCcw className="size-3" aria-hidden="true" />
                  {zh ? "重置" : "Reset"}
                </button>
              </div>
            </div>

            <CardStepperBar
              currentIndex={lockedCardIndex}
              total={stageCards.length}
              hasLocked={lockedCardIndex >= 0}
              onPrev={() => stepCard(-1)}
              onNext={() => stepCard(1)}
              onUnlock={() => setLockedCardKey(null)}
              zh={zh}
            />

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
                          <ArrowDown className="size-3 text-[#e11d48]" aria-hidden="true" />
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
                        const cardKey = `b:${node.id}`;
                        const isLocked = lockedCardKey === cardKey;
                        const isGoal = node.kind === "goal";
                        const isGiven = node.kind === "given";
                        const hintLevel = getNodeHintLevel(node);
                        const nodeProofReasons = resolveCardProofReasons({
                          proofReasons: node.proofReasons,
                          texts: [
                            node.targetExpr["zh-HK"],
                            node.move["zh-HK"],
                            ...node.reasonChips.map((c) => c.label["zh-HK"]),
                          ],
                        });
                        const showNextButton =
                          isFrontierLayer &&
                          (hasOpenBranch
                            ? node.kind !== "given"
                            : nodeIndex === nodes.length - 1);

                        return (
                          <article
                            key={node.id}
                            data-card-key={cardKey}
                            data-card-locked={isLocked ? "true" : "false"}
                            data-hint-level={hintLevel}
                            onClick={() => toggleCardLock(cardKey)}
                            onMouseEnter={() => {
                              setCardHoverId(node.highlightId);
                              setHoveredBackwardNodeId(node.id);
                            }}
                            onMouseLeave={() => {
                              setCardHoverId(null);
                              setHoveredBackwardNodeId(null);
                            }}
                            className={cn(
                              "flex cursor-pointer flex-col rounded-lg border p-3.5 transition-all",
                              isLocked
                                ? "border-indigo-600 ring-2 ring-indigo-500/25"
                                : isGoal
                                  ? "border-[#fecdd3] bg-[#fff1f2]/80 hover:border-[#e11d48]"
                                  : isGiven
                                    ? "border-emerald-300 bg-emerald-50/70 hover:border-emerald-500"
                                    : "border-border/80 bg-white hover:border-indigo-400",
                              isLocked && isGoal
                                ? "bg-[#fff1f2]/90"
                                : isLocked && isGiven
                                  ? "bg-emerald-50/85"
                                  : isLocked
                                    ? "bg-indigo-50/20"
                                    : undefined,
                            )}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span
                                  className={cn(
                                    "rounded px-2 py-0.5 text-[11px] font-semibold",
                                    isGoal
                                      ? "bg-[#e11d48] text-white"
                                      : isGiven
                                        ? "bg-[#059669] text-white"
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
                                {isLocked ? (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-600 px-2 py-0.5 text-[10.5px] font-semibold text-white">
                                    <Lock className="size-2.5" aria-hidden="true" />
                                    {zh ? "已鎖定聚焦" : "Locked"}
                                  </span>
                                ) : null}
                              </div>

                              {node.unlockAuxOps?.length ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                                  <Sparkles className="size-3" aria-hidden="true" />
                                  {zh ? "已添輔助線（綠虛線）" : "Aux line added"}
                                </span>
                              ) : null}
                            </div>

                            <h3 className="font-heading mt-2 text-lg font-medium text-foreground">
                              <RichMathText text={node.targetExpr[locale]} />
                            </h3>
                            <p className="mt-1 text-xs leading-5 text-muted-foreground">
                              <RichMathText text={node.questionPrompt[locale]} />
                            </p>

                            {hintLevel === 0 ? (
                              <div className="mt-2.5 flex flex-wrap items-center gap-2 rounded-md border border-dashed border-amber-300 bg-amber-50/70 px-2.5 py-2">
                                <button
                                  type="button"
                                  data-testid="stage3-hint-1"
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    setLockedCardKey(cardKey);
                                    setNodeHintLevel(node.id, 1);
                                  }}
                                  className="inline-flex items-center gap-1 rounded bg-amber-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-amber-700"
                                >
                                  <Lightbulb className="size-3" aria-hidden="true" />
                                  {zh ? "提示 1：看用哪條定理" : "Hint 1: Which theorem?"}
                                </button>
                                <button
                                  type="button"
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    setLockedCardKey(cardKey);
                                    setNodeHintLevel(node.id, 2);
                                  }}
                                  className="text-xs font-medium text-slate-600 underline decoration-slate-300 underline-offset-2 hover:text-slate-900"
                                >
                                  {zh ? "直接看完整思路" : "Show full reasoning"}
                                </button>
                              </div>
                            ) : null}

                            {hintLevel >= 1 ? (
                              zh ? (
                                <ProofReasonStrip reasons={nodeProofReasons} />
                              ) : nodeProofReasons.length > 0 ? (
                                <div className="mt-2 flex flex-wrap items-center gap-1.5 rounded-md border border-amber-200 bg-amber-50/75 px-2.5 py-1.5 text-[11px]">
                                  <span className="font-semibold text-amber-800">Reason</span>
                                  {nodeProofReasons.map((r) => (
                                    <span
                                      key={r.id}
                                      className="rounded border border-amber-200 bg-white px-2 py-0.5 font-mono text-[10.5px] font-medium text-indigo-700"
                                    >
                                      {r.en}
                                    </span>
                                  ))}
                                </div>
                              ) : null
                            ) : null}

                            {hintLevel === 1 ? (
                              <div className="mt-2 flex flex-wrap items-center gap-2 rounded-md border border-dashed border-indigo-200 bg-indigo-50/60 px-2.5 py-2">
                                <button
                                  type="button"
                                  data-testid="stage3-hint-2"
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    setLockedCardKey(cardKey);
                                    setNodeHintLevel(node.id, 2);
                                  }}
                                  className="inline-flex items-center gap-1 rounded bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-indigo-700"
                                >
                                  <Eye className="size-3" aria-hidden="true" />
                                  {zh ? "提示 2：看依據與關鍵轉化" : "Hint 2: Show basis & move"}
                                </button>
                              </div>
                            ) : null}

                            {hintLevel >= 2 ? (
                              <>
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
                              </>
                            ) : null}

                            {(hintLevel >= 2 && node.needsLabel) || showNextButton ? (
                              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2.5">
                                {hintLevel >= 2 && node.needsLabel ? (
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
                                    className="ml-auto inline-flex shrink-0 items-center gap-1 rounded bg-[#e11d48] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#be123c]"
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
                  onClick={() => {
                    enterStage("forward");
                    rightPaneRef.current?.scrollTo({ top: 0, behavior: "instant" });
                  }}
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
          <section className="space-y-3.5">
            <div className="flex flex-wrap items-start justify-between gap-2 rounded-lg border border-[#ddd6fe] bg-[#f5f3ff] p-3.5 text-xs leading-6 text-[#4c1d95]">
              <div className="min-w-0 flex-1">
                <p className="font-semibold">
                  {zh
                    ? "從已知到所求：把剛才倒推的路徑反過來落筆"
                    : "From Givens to Goal: Reverse the Backward Path"}
                </p>
                <p className="mt-0.5">
                  {zh
                    ? "左圖保留直接資料（藍）與輔助線（綠虛線）；訂選任何一步或理由膠囊，會把計出的數值（紫）持續疊留在圖上，不會取消上一步。"
                    : "Direct marks stay blue and aux lines stay green dashed; pinning any step or pill keeps all computed values (purple) together on the figure."}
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

            <CardStepperBar
              currentIndex={lockedCardIndex}
              total={stageCards.length}
              hasLocked={lockedCardIndex >= 0}
              onPrev={() => stepCard(-1)}
              onNext={() => stepCard(1)}
              onUnlock={() => setLockedCardKey(null)}
              zh={zh}
            />

            {prototype.forwardSteps.map((step) => {
              const cardKey = `f:${step.step}`;
              const isLocked = lockedCardKey === cardKey;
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
                  data-card-key={cardKey}
                  data-card-locked={isLocked ? "true" : "false"}
                  onClick={() => toggleCardLock(cardKey)}
                  onMouseEnter={() => setCardHoverId(step.highlightId)}
                  onMouseLeave={() => setCardHoverId(null)}
                  className={cn(
                    "cursor-pointer rounded-lg border p-4 transition-all",
                    isLocked
                      ? "border-indigo-600 bg-indigo-50/20 ring-2 ring-indigo-500/25"
                      : hasPinnedInStep
                        ? "border-[#7c3aed] bg-[#f5f3ff]/35"
                        : "border-border bg-white hover:border-[#7c3aed]",
                  )}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="rounded bg-[#7c3aed] px-2 py-0.5 text-xs font-semibold text-white">
                        {zh ? `第 ${step.step} 步` : `Step ${step.step}`}
                      </span>
                      <h3 className="font-heading text-lg font-medium text-foreground">
                        <RichMathText text={step.title[locale]} />
                      </h3>
                      {isLocked ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-indigo-600 px-2 py-0.5 text-[10.5px] font-semibold text-white">
                          <Lock className="size-2.5" aria-hidden="true" />
                          {zh ? "已鎖定聚焦" : "Locked"}
                        </span>
                      ) : null}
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

                  {zh ? (
                    <ProofReasonStrip
                      reasons={resolveCardProofReasons({
                        proofReasons: step.proofReasons,
                        texts: [
                          step.title["zh-HK"],
                          step.explanation["zh-HK"],
                          ...step.reasonChips.map((c) => c.label["zh-HK"]),
                        ],
                      })}
                    />
                  ) : null}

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

        {showOfficialMarkingToggle ? <OfficialMarkingPanel question={question} /> : null}
      </section>
    </div>
  );
}
