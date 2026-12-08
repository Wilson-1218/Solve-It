"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Flag,
  Lightbulb,
  Lock,
  Pin,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  LabFigureCanvas,
  type PersistentOverlayItem,
  type QaOffsetCommitPayload,
} from "@/components/lab-figure-canvas";
import { OfficialMarkingPanel } from "@/components/official-marking-panel";
import { PaperStem } from "@/components/bank-stem";
import { useLocale } from "@/components/locale-provider";
import { RichMathText, StepProse } from "@/components/rich-math-text";
import type { BankQuestion } from "@/lib/bank/types";
import {
  buildBackwardFormulaLine,
  buildRatioScaleFormulaLine,
  buildSvgCalloutForCard,
  buildTranslateFormulaLine,
  stripLatexToUnicode,
} from "@/lib/lab/callout-utils";
import { resolveCardProofReasons } from "@/lib/lab/geometry-reasons";
import { extractAllowedGivenNumbers } from "@/lib/lab/highlight-sanitize";
import type { QaIssueContext } from "@/lib/lab/qa-store";
import type {
  GeometryProofReason,
  LabBackwardNode,
  LabForwardStep,
  LabPrototype,
} from "@/lib/lab/types";
import { cn } from "@/lib/utils";

type ActiveStage = "translate" | "backward" | "ratio-scale" | "forward";

function getStageTabLabel(stage: ActiveStage, isRatioArea: boolean): string {
  if (isRatioArea) {
    return stage === "forward" ? "② 面積傳遞推演" : "① 建立比例尺";
  }
  if (stage === "translate") return "① 審題線索";
  if (stage === "backward") return "② 從所求倒推";
  return "③ 順向計算";
}

function dedupeAuxOps(
  ops: Array<Record<string, unknown>>,
): Array<Record<string, unknown>> {
  const seen = new Set<string>();
  const out: Array<Record<string, unknown>> = [];
  for (const op of ops) {
    const key = JSON.stringify(op);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(op);
  }
  return out;
}

const CIRCLED_NUMS = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨", "⑩"];

function TriangleAwareText({ text }: { text: string }) {
  if (!text.includes("△")) return <>{text}</>;
  const parts = text.split("△");
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {i > 0 ? (
            <span className="math-tri" aria-label="△">
              △
            </span>
          ) : null}
          {part}
        </span>
      ))}
    </>
  );
}

function InlineReasonPills({
  reasons,
  zh,
  fallback,
}: {
  reasons: GeometryProofReason[];
  zh: boolean;
  fallback?: string;
}) {
  if (reasons.length === 0) {
    if (!fallback) return null;
    return (
      <span className="truncate text-xs font-semibold text-slate-700">
        <TriangleAwareText text={fallback.replace(/\s*∥\s*/g, " // ")} />
      </span>
    );
  }
  const shown = reasons.slice(0, 2);
  if (!zh) {
    return (
      <span className="inline-flex flex-wrap items-center gap-1">
        {shown.map((r) => (
          <span
            key={`${r.id}-${r.en}`}
            lang="en"
            className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-indigo-700"
          >
            <TriangleAwareText text={r.en} />
          </span>
        ))}
      </span>
    );
  }
  return (
    <span
      data-testid="card-proof-reasons"
      className="inline-flex flex-wrap items-center gap-1"
    >
      {shown.map((reason) => (
        <span
          key={`${reason.id}-${reason.en}`}
          className="inline-flex flex-wrap items-baseline gap-1 rounded border border-slate-200 bg-slate-50/90 px-1.5 py-0.5 text-[11px] leading-4"
        >
          <span className="font-semibold text-slate-800">{reason.zh}</span>
          <span className="text-slate-400" aria-hidden="true">
            ·
          </span>
          <span lang="en" className="font-mono text-[10px] font-medium text-indigo-700">
            <TriangleAwareText text={reason.en} />
          </span>
        </span>
      ))}
    </span>
  );
}

function DetailToggleButton({
  expanded,
  onToggle,
  zh,
}: {
  expanded: boolean;
  onToggle: () => void;
  zh: boolean;
}) {
  return (
    <button
      type="button"
      data-testid="card-detail-toggle"
      aria-expanded={expanded}
      onClick={(event) => {
        event.stopPropagation();
        onToggle();
      }}
      className={cn(
        "inline-flex h-5 shrink-0 items-center justify-center rounded border px-1.5 text-[10.5px] font-semibold transition-colors",
        expanded
          ? "border-slate-700 bg-slate-800 text-white"
          : "border-slate-200 bg-slate-50 text-slate-500 hover:border-slate-400 hover:text-slate-800",
      )}
      title={zh ? "展開或收起詳細文字解說" : "Toggle detailed explanation"}
    >
      {zh ? "詳" : "Info"}
    </button>
  );
}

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
      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/75 bg-white/95 px-3 py-1.5 text-xs"
    >
      <span className="text-[11px] text-muted-foreground">
        {hasLocked
          ? zh
            ? `已鎖定 ${currentIndex + 1} / ${total} · 按 ↑↓ 盯著左圖逐步看`
            : `Locked ${currentIndex + 1} / ${total} · Press ↑↓ to step on figure`
          : zh
            ? "點卡或按 ↑↓ 鎖定左圖氣泡聚焦"
            : "Click a card or press ↑↓ for figure callouts"}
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
          title={zh ? "上一張 (↑)" : "Previous (↑)"}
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
          title={zh ? "下一張 (↓)" : "Next (↓)"}
        >
          {zh ? "下一張" : "Next"}
          <ChevronDown className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function GuidedQuestionView({
  prototype,
  question,
  showOfficialMarkingToggle = false,
  pickedChoice: controlledPickedChoice,
  initialPickedChoice = null,
  onPickChoice,
  qaMode = false,
  qaStressTest = false,
  qaOffsets,
  onQaOffsetCommit,
  onOpenQaLogger,
}: {
  prototype: LabPrototype;
  question: BankQuestion;
  showOfficialMarkingToggle?: boolean;
  pickedChoice?: string | null;
  initialPickedChoice?: string | null;
  onPickChoice?: (label: string) => void;
  qaMode?: boolean;
  qaStressTest?: boolean;
  qaOffsets?: Record<string, { dx: number; dy: number }>;
  onQaOffsetCommit?: (
    payload: QaOffsetCommitPayload & { tabLabel: string; stepLabel: string },
  ) => void;
  onOpenQaLogger?: (ctx: QaIssueContext) => void;
}) {
  const { locale, questionLocale, setQuestionLocale } = useLocale();
  const zh = locale === "zh-HK";
  const qZh = questionLocale === "zh-HK";

  const maxLayer = useMemo(
    () => Math.max(0, ...prototype.backwardNodes.map((node) => node.layer)),
    [prototype],
  );

  const allDerivedChipIds = useMemo(
    () =>
      prototype.forwardSteps.flatMap((step) =>
        step.reasonChips
          .filter((chip) => Boolean(chip.derivedOverlay))
          .map((chip) => chip.id),
      ),
    [prototype],
  );

  const isRatioArea =
    prototype.strategy === "ratio-area" && Boolean(prototype.ratioScaleSteps?.length);
  const ratioScaleSteps = useMemo(
    () => prototype.ratioScaleSteps || [],
    [prototype.ratioScaleSteps],
  );

  const allRatioScaleIds = useMemo(
    () => ratioScaleSteps.filter((step) => Boolean(step.scaleOverlay)).map((step) => step.id),
    [ratioScaleSteps],
  );

  const stressOnMount = Boolean(qaMode && qaStressTest);
  const [stage, setStage] = useState<ActiveStage>(() =>
    stressOnMount ? "forward" : isRatioArea ? "ratio-scale" : "translate",
  );
  const [revealedLayer, setRevealedLayer] = useState(() =>
    stressOnMount ? maxLayer : 0,
  );
  const [revealedRatioScaleIds, setRevealedRatioScaleIds] = useState<string[]>(() =>
    stressOnMount ? allRatioScaleIds : [],
  );
  const [stemHoverId, setStemHoverId] = useState<string | null>(null);
  const [hoveredCardKey, setHoveredCardKey] = useState<string | null>(null);
  const [pinnedStemHighlightId, setPinnedStemHighlightId] = useState<string | null>(null);
  const [lockedCardKey, setLockedCardKey] = useState<string | null>(null);
  const [pinnedForwardChipIds, setPinnedForwardChipIds] = useState<string[]>(() =>
    stressOnMount ? allDerivedChipIds : [],
  );
  const [revealMarksNonce, setRevealMarksNonce] = useState(0);
  const [hoveredTranslationId, setHoveredTranslationId] = useState<string | null>(null);
  const [expandedDetailKeys, setExpandedDetailKeys] = useState<Record<string, boolean>>({});
  const [localPickedChoice, setLocalPickedChoice] = useState<string | null>(
    () => initialPickedChoice,
  );
  const pickedChoice =
    controlledPickedChoice !== undefined ? controlledPickedChoice : localPickedChoice;
  const rightPaneRef = useRef<HTMLElement>(null);

  const triggerRevealMarks = useCallback(() => {
    setRevealMarksNonce((n) => n + 1);
  }, []);

  const revealRatioScaleUpTo = useCallback(
    (stepId: string) => {
      const idx = ratioScaleSteps.findIndex((s) => s.id === stepId);
      if (idx < 0) return;
      const idsToReveal = ratioScaleSteps
        .slice(0, idx + 1)
        .filter((s) => Boolean(s.scaleOverlay))
        .map((s) => s.id);
      if (idsToReveal.length === 0) return;
      setRevealedRatioScaleIds((prev) => {
        const next = new Set(prev);
        for (const id of idsToReveal) next.add(id);
        return next.size === prev.length ? prev : [...next];
      });
    },
    [ratioScaleSteps],
  );

  // When QA Stress Test is toggled ON live, immediately reveal all aux lines + ratio scales + pin all forward values
  const prevStressRef = useRef(stressOnMount);
  useEffect(() => {
    const activeStress = Boolean(qaMode && qaStressTest);
    if (activeStress && !prevStressRef.current) {
      setStage("forward");
      setRevealedLayer(maxLayer);
      setRevealedRatioScaleIds(allRatioScaleIds);
      setPinnedForwardChipIds(allDerivedChipIds);
      setRevealMarksNonce((n) => n + 1);
    }
    prevStressRef.current = activeStress;
  }, [qaMode, qaStressTest, maxLayer, allRatioScaleIds, allDerivedChipIds]);

  const allowedGivenNumbers = useMemo(
    () =>
      extractAllowedGivenNumbers(prototype.directMarks, [
        question.stem,
        question.stemZh,
      ]),
    [prototype.directMarks, question.stem, question.stemZh],
  );

  const allPossibleMarkOps = useMemo(
    () =>
      dedupeAuxOps([
        ...ratioScaleSteps.flatMap((step) => step.unlockAuxOps || []),
        ...prototype.backwardNodes.flatMap((node) => node.unlockAuxOps || []),
      ]),
    [ratioScaleSteps, prototype.backwardNodes],
  );

  // Direct marks from the question stem are ready for toggle;
  // left figure defaults to [原題圖] and auto-switches to marked view when user clicks cards / pins values.
  const directPersistentItems = useMemo(
    () =>
      prototype.directMarks.map((item) => ({
        id: item.id,
        highlightId: item.highlightId,
        overlay: item.persistentOverlay,
      })),
    [prototype.directMarks],
  );

  // Scheme A: In Tab 1 ("ratio-scale"), accumulate built ratio scale marks as the student inspects cards;
  // in Tab 2 ("forward"), automatically keep ALL built ratio scale marks on the diagram (replacing unscaled direct marks on the same edges).
  const ratioScalePersistentItems = useMemo(() => {
    if (!isRatioArea) return [];
    const out: PersistentOverlayItem[] = [];
    for (const step of ratioScaleSteps) {
      if (!step.scaleOverlay) continue;
      if (stage === "forward" || revealedRatioScaleIds.includes(step.id)) {
        out.push({
          id: `rs-${step.id}`,
          highlightId: step.highlightId,
          overlay: step.scaleOverlay,
          isRatioScale: true,
        });
      }
    }
    return out;
  }, [isRatioArea, ratioScaleSteps, stage, revealedRatioScaleIds]);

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
    () => [...directPersistentItems, ...ratioScalePersistentItems, ...forwardPersistentItems],
    [directPersistentItems, ratioScalePersistentItems, forwardPersistentItems],
  );

  const auxOps = useMemo(() => {
    if (stage === "ratio-scale") {
      return dedupeAuxOps(ratioScaleSteps.flatMap((step) => step.unlockAuxOps || []));
    }
    if (stage === "forward") {
      return allPossibleMarkOps;
    }
    if (stage === "backward") {
      return prototype.backwardNodes
        .filter((node) => node.unlockAuxOps?.length && node.layer <= revealedLayer)
        .flatMap((node) => node.unlockAuxOps || []);
    }
    return [];
  }, [prototype.backwardNodes, ratioScaleSteps, allPossibleMarkOps, stage, revealedLayer]);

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
    if (stage === "ratio-scale") {
      return ratioScaleSteps.map((step) => ({
        cardKey: `r:${step.id}`,
        highlightId: step.highlightId,
      }));
    }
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
    return prototype.forwardSteps.map((step) => ({
      cardKey: `f:${step.step}`,
      highlightId: step.highlightId,
    }));
  }, [stage, ratioScaleSteps, prototype.translations, prototype.forwardSteps, visibleBackwardNodes]);

  const lockedCardIndex = useMemo(
    () => (lockedCardKey ? stageCards.findIndex((c) => c.cardKey === lockedCardKey) : -1),
    [stageCards, lockedCardKey],
  );

  const activeCardKey = hoveredCardKey ?? lockedCardKey;
  const activeCardEntry = useMemo(
    () => (activeCardKey ? stageCards.find((c) => c.cardKey === activeCardKey) || null : null),
    [stageCards, activeCardKey],
  );

  const effectiveHighlightId =
    stemHoverId ??
    activeCardEntry?.highlightId ??
    (stage !== "forward" ? pinnedStemHighlightId : null);

  const activeHighlight = effectiveHighlightId
    ? prototype.highlights[effectiveHighlightId] || null
    : null;

  // Spatial-contiguity SVG Floating Callout Pill: single-language Geometry Theorem / Reason
  // 中文 -> Chinese theorem only; 英題中解 / EN -> English abbreviation only
  const calloutLocale: "zh-HK" | "en" = questionLocale === "en" ? "en" : "zh-HK";

  const activeCallout = useMemo(() => {
    if (stemHoverId || !activeCardKey) return null;
    if (stage === "ratio-scale" && activeCardKey.startsWith("r:")) {
      const id = activeCardKey.slice(2);
      const step = ratioScaleSteps.find((s) => s.id === id) || null;
      if (!step) return null;
      const proofReasons = resolveCardProofReasons({
        proofReasons: step.proofReasons,
        texts: [
          step.title["zh-HK"],
          step.formula["zh-HK"],
          step.detail["zh-HK"],
          ...step.reasonChips.map((c) => c.label["zh-HK"]),
        ],
      });
      return buildSvgCalloutForCard({
        stage: "ratio-scale",
        calloutLocale,
        allowedGivenNumbers,
        ratioScaleStep: step,
        proofReasons,
        highlight: prototype.highlights[step.highlightId] || null,
      });
    }
    if (stage === "translate" && activeCardKey.startsWith("t:")) {
      const id = activeCardKey.slice(2);
      const item = prototype.translations.find((t) => t.id === id) || null;
      if (!item) return null;
      const proofReasons = resolveCardProofReasons({
        proofReasons: item.proofReasons,
        texts: [
          item.cue["zh-HK"],
          item.translation["zh-HK"],
          ...item.reasonChips.map((c) => c.label["zh-HK"]),
        ],
      });
      return buildSvgCalloutForCard({
        stage: "translate",
        calloutLocale,
        allowedGivenNumbers,
        translationItem: item,
        proofReasons,
        highlight: prototype.highlights[item.highlightId] || null,
      });
    }
    if (stage === "backward" && activeCardKey.startsWith("b:")) {
      const id = activeCardKey.slice(2);
      const node = visibleBackwardNodes.find((n) => n.id === id) || null;
      if (!node) return null;
      const proofReasons = resolveCardProofReasons({
        proofReasons: node.proofReasons,
        texts: [
          node.targetExpr["zh-HK"],
          node.move["zh-HK"],
          ...node.reasonChips.map((c) => c.label["zh-HK"]),
        ],
      });
      return buildSvgCalloutForCard({
        stage: "backward",
        calloutLocale,
        allowedGivenNumbers,
        backwardNode: node,
        proofReasons,
        highlight: prototype.highlights[node.highlightId] || null,
      });
    }
    if (stage === "forward" && activeCardKey.startsWith("f:")) {
      const stepNum = Number(activeCardKey.slice(2));
      const step = prototype.forwardSteps.find((s) => s.step === stepNum) || null;
      if (!step) return null;
      const proofReasons = resolveCardProofReasons({
        proofReasons: step.proofReasons,
        texts: [
          step.title["zh-HK"],
          step.explanation["zh-HK"],
          ...step.reasonChips.map((c) => c.label["zh-HK"]),
        ],
      });
      return buildSvgCalloutForCard({
        stage: "forward",
        calloutLocale,
        allowedGivenNumbers,
        forwardStep: step,
        proofReasons,
        highlight: prototype.highlights[step.highlightId] || null,
      });
    }
    return null;
  }, [
    stemHoverId,
    activeCardKey,
    stage,
    ratioScaleSteps,
    prototype,
    visibleBackwardNodes,
    calloutLocale,
    allowedGivenNumbers,
  ]);

  const questionCode = `${question.year} ${question.paper} Q${question.qNo}`;
  const topicCode = prototype.topicIds?.[0] || "";

  const currentStepLabel = useMemo(() => {
    if (activeCardKey?.startsWith("r:")) {
      const idx = ratioScaleSteps.findIndex((s) => `r:${s.id}` === activeCardKey);
      return idx >= 0 ? `比例尺 ${idx + 1}` : "建立比例尺";
    }
    if (activeCardKey?.startsWith("t:")) {
      const idx = prototype.translations.findIndex((t) => `t:${t.id}` === activeCardKey);
      return idx >= 0 ? `線索 ${idx + 1}` : "審題線索";
    }
    if (activeCardKey?.startsWith("b:")) {
      const node = visibleBackwardNodes.find((n) => `b:${n.id}` === activeCardKey);
      if (node) {
        return node.branch ? `倒推第 ${node.layer} 層 (支線 ${node.branch})` : `倒推第 ${node.layer} 層`;
      }
    }
    if (activeCardKey?.startsWith("f:")) {
      return `Step ${activeCardKey.slice(2)}`;
    }
    return stage === "forward" ? "全圖壓力測試" : "圖面標記";
  }, [activeCardKey, ratioScaleSteps, prototype.translations, visibleBackwardNodes, stage]);

  const buildCurrentQaContext = useCallback((): QaIssueContext => {
    if (activeCardKey?.startsWith("r:")) {
      const idx = ratioScaleSteps.findIndex((s) => `r:${s.id}` === activeCardKey);
      const step = ratioScaleSteps[idx];
      if (step) {
        const rs = resolveCardProofReasons({
          proofReasons: step.proofReasons,
          texts: [
            step.title["zh-HK"],
            step.formula["zh-HK"],
            step.detail["zh-HK"],
            ...step.reasonChips.map((c) => c.label["zh-HK"]),
          ],
        });
        const formula = buildRatioScaleFormulaLine(step, "zh-HK");
        return {
          questionId: prototype.questionId,
          questionCode,
          topicTag: topicCode,
          tabLabel: getStageTabLabel("ratio-scale", true),
          stepLabel: `比例尺 ${idx + 1}`,
          originalContent: `${rs.map((r) => r.zh).join(" / ") || stripLatexToUnicode(step.title["zh-HK"])} | ${formula}`,
        };
      }
    }
    if (activeCardKey?.startsWith("t:")) {
      const idx = prototype.translations.findIndex((t) => `t:${t.id}` === activeCardKey);
      const item = prototype.translations[idx];
      if (item) {
        const rs = resolveCardProofReasons({
          proofReasons: item.proofReasons,
          texts: [item.cue["zh-HK"], item.translation["zh-HK"], ...item.reasonChips.map((c) => c.label["zh-HK"])],
        });
        const formula = buildTranslateFormulaLine(item, "zh-HK", allowedGivenNumbers);
        return {
          questionId: prototype.questionId,
          questionCode,
          topicTag: topicCode,
          tabLabel: getStageTabLabel("translate", false),
          stepLabel: `線索 ${idx + 1}`,
          originalContent: `${rs.map((r) => r.zh).join(" / ") || `線索 ${idx + 1}`} | ${formula}`,
        };
      }
    }
    if (activeCardKey?.startsWith("b:")) {
      const node = visibleBackwardNodes.find((n) => `b:${n.id}` === activeCardKey);
      if (node) {
        const rs = resolveCardProofReasons({
          proofReasons: node.proofReasons,
          texts: [node.targetExpr["zh-HK"], node.move["zh-HK"], ...node.reasonChips.map((c) => c.label["zh-HK"])],
        });
        const formula = buildBackwardFormulaLine(node, "zh-HK", allowedGivenNumbers);
        return {
          questionId: prototype.questionId,
          questionCode,
          topicTag: topicCode,
          tabLabel: getStageTabLabel("backward", false),
          stepLabel: node.branch ? `倒推第 ${node.layer} 層 (支線 ${node.branch})` : `倒推第 ${node.layer} 層`,
          originalContent: `${rs.map((r) => r.zh).join(" / ") || node.reasoning?.theorem["zh-HK"] || ""} | ${formula}`,
        };
      }
    }
    if (activeCardKey?.startsWith("f:")) {
      const stepNum = Number(activeCardKey.slice(2));
      const step = prototype.forwardSteps.find((s) => s.step === stepNum);
      if (step) {
        const rs = resolveCardProofReasons({
          proofReasons: step.proofReasons,
          texts: [step.title["zh-HK"], step.explanation["zh-HK"], ...step.reasonChips.map((c) => c.label["zh-HK"])],
        });
        const latexText = Array.isArray(step.latex) ? step.latex.join(" ; ") : step.latex;
        return {
          questionId: prototype.questionId,
          questionCode,
          topicTag: topicCode,
          tabLabel: getStageTabLabel("forward", isRatioArea),
          stepLabel: `Step ${step.step}`,
          originalContent: `${rs.map((r) => r.zh).join(" / ") || stripLatexToUnicode(step.title["zh-HK"])} | ${stripLatexToUnicode(latexText)}`,
        };
      }
    }
    return {
      questionId: prototype.questionId,
      questionCode,
      topicTag: topicCode,
      tabLabel: getStageTabLabel(stage, isRatioArea),
      stepLabel: "整體圖形／題目",
      originalContent: stripLatexToUnicode(prototype.title["zh-HK"]),
    };
  }, [
    activeCardKey,
    ratioScaleSteps,
    isRatioArea,
    prototype,
    visibleBackwardNodes,
    allowedGivenNumbers,
    questionCode,
    topicCode,
    stage,
  ]);

  const scrollCardIntoView = useCallback((cardKey: string) => {
    const pane = rightPaneRef.current;
    if (!pane) return;
    const target = pane.querySelector<HTMLElement>(`[data-card-key="${cardKey}"]`);
    target?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, []);

  const enterStage = useCallback(
    (next: ActiveStage) => {
      setStemHoverId(null);
      setHoveredCardKey(null);
      setPinnedStemHighlightId(null);
      setLockedCardKey(null);
      setStage(next);
      if (isRatioArea && next === "forward") {
        setRevealedRatioScaleIds(allRatioScaleIds);
        triggerRevealMarks();
      }
    },
    [isRatioArea, allRatioScaleIds, triggerRevealMarks],
  );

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
      setPinnedStemHighlightId(null);
      setHoveredCardKey(null);
      setStemHoverId(null);
      setLockedCardKey(nextKey);
      if (nextKey.startsWith("r:")) {
        revealRatioScaleUpTo(nextKey.slice(2));
      }
      triggerRevealMarks();
      scrollCardIntoView(nextKey);
    },
    [
      stageCards,
      lockedCardIndex,
      scrollCardIntoView,
      triggerRevealMarks,
      revealRatioScaleUpTo,
    ],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable ||
          Boolean(target.closest('[role="dialog"]')))
      ) {
        return;
      }
      if (event.key === "ArrowDown" && stageCards.length > 0) {
        event.preventDefault();
        stepCard(1);
      } else if (event.key === "ArrowUp" && stageCards.length > 0) {
        event.preventDefault();
        stepCard(-1);
      } else if (event.key === "1") {
        event.preventDefault();
        enterStage(isRatioArea ? "ratio-scale" : "translate");
      } else if (event.key === "2") {
        event.preventDefault();
        enterStage(isRatioArea ? "forward" : "backward");
      } else if (event.key === "3" && !isRatioArea) {
        event.preventDefault();
        enterStage("forward");
      } else if ((event.key === "f" || event.key === "F") && qaMode && onOpenQaLogger) {
        event.preventDefault();
        onOpenQaLogger(buildCurrentQaContext());
      } else if (event.key === "Escape" && (lockedCardKey || pinnedStemHighlightId)) {
        setLockedCardKey(null);
        setPinnedStemHighlightId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    isRatioArea,
    stageCards.length,
    stepCard,
    enterStage,
    lockedCardKey,
    pinnedStemHighlightId,
    qaMode,
    onOpenQaLogger,
    buildCurrentQaContext,
  ]);

  function toggleCardLock(cardKey: string) {
    setPinnedStemHighlightId(null);
    const willLock = lockedCardKey !== cardKey;
    setLockedCardKey(willLock ? cardKey : null);
    if (willLock) {
      if (cardKey.startsWith("r:")) {
        revealRatioScaleUpTo(cardKey.slice(2));
      }
      triggerRevealMarks();
    }
  }

  function toggleRatioScalePin(stepId: string) {
    setRevealedRatioScaleIds((prev) =>
      prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId],
    );
    triggerRevealMarks();
  }

  function toggleStemPin(highlightId: string) {
    setLockedCardKey(null);
    const willPin = pinnedStemHighlightId !== highlightId;
    setPinnedStemHighlightId(willPin ? highlightId : null);
    if (willPin) triggerRevealMarks();
  }

  function toggleDetail(cardKey: string) {
    setExpandedDetailKeys((current) => ({
      ...current,
      [cardKey]: !current[cardKey],
    }));
  }

  function toggleForwardStepPin(step: LabForwardStep) {
    const chipIds = step.reasonChips
      .filter((chip) => Boolean(chip.derivedOverlay))
      .map((chip) => chip.id);
    if (chipIds.length === 0) return;
    triggerRevealMarks();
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
          callout={activeCallout}
          isPinned={
            stage === "forward"
              ? pinnedForwardChipIds.length > 0 || Boolean(lockedCardKey)
              : Boolean(pinnedStemHighlightId || lockedCardKey)
          }
          onClearPin={() => {
            setLockedCardKey(null);
            if (stage === "forward") {
              setPinnedForwardChipIds([]);
            } else {
              setPinnedStemHighlightId(null);
            }
          }}
          locale={locale}
          defaultShowMarks={stressOnMount}
          revealMarksNonce={revealMarksNonce}
          qaMode={qaMode}
          qaOffsets={qaOffsets}
          onQaOffsetCommit={
            onQaOffsetCommit
              ? (payload) =>
                  onQaOffsetCommit({
                    ...payload,
                    tabLabel: getStageTabLabel(stage, isRatioArea),
                    stepLabel: currentStepLabel,
                  })
              : undefined
          }
          onQaQuickFlag={
            onOpenQaLogger ? () => onOpenQaLogger(buildCurrentQaContext()) : undefined
          }
        />
      </section>

      <section
        ref={rightPaneRef}
        data-lab-scroll-pane="true"
        className="min-w-0 space-y-3 md:col-span-5 md:min-h-0 md:overflow-y-auto md:overscroll-contain md:pr-2 md:pb-14"
      >
        <article className="sketch p-3.5 sm:p-4">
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
            <span className="text-[11px]">
              {zh ? "移過螢光句看圖" : "Hover phrases"}
            </span>
          </div>

          <div className="mt-2 text-[15px] leading-7 text-foreground">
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
                    setStemHoverId(hlId);
                    if (seg.translationId) setHoveredTranslationId(seg.translationId);
                  }}
                  onMouseLeave={() => {
                    setStemHoverId(null);
                    setHoveredTranslationId(null);
                  }}
                  onFocus={() => {
                    setStemHoverId(hlId);
                    if (seg.translationId) setHoveredTranslationId(seg.translationId);
                  }}
                  onBlur={() => {
                    setStemHoverId(null);
                    setHoveredTranslationId(null);
                  }}
                  onClick={() => toggleStemPin(hlId)}
                  className={cn(
                    "cursor-pointer rounded px-1 py-0.5 transition-colors",
                    seg.isTarget
                      ? "bg-[#fff1f2] font-semibold text-[#be123c] underline decoration-[#e11d48]/60 decoration-wavy underline-offset-4"
                      : hoveredTranslationId === seg.translationId ||
                          pinnedStemHighlightId === hlId
                        ? "bg-indigo-100 text-indigo-900"
                        : "bg-indigo-50/80 underline decoration-indigo-400/50 decoration-dotted underline-offset-4 hover:bg-indigo-100/80",
                  )}
                >
                  <RichMathText text={seg.text[questionLocale]} />
                </span>
              );
            })}
          </div>

          {choices.length > 0 ? (
            <div className="mt-3">
              <ul className="grid grid-cols-2 gap-1.5">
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
                          "w-full rounded border px-2.5 py-1 text-left text-sm transition-colors",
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
                    "mt-2 rounded border p-2 text-xs leading-5",
                    pickedLetter === answerLetter
                      ? "border-emerald-600 bg-emerald-50 text-emerald-950"
                      : "border-red-600 bg-red-50 text-red-900",
                  )}
                >
                  <p className="font-medium">
                    <RichMathText text={matchedDistractor.why[locale]} />
                  </p>
                  <p className="mt-0.5 opacity-90">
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
          data-strategy={isRatioArea ? "ratio-area" : "backward"}
          className={cn("grid gap-1.5", isRatioArea ? "grid-cols-2" : "grid-cols-3")}
        >
          {(isRatioArea
            ? ([
                {
                  id: "ratio-scale",
                  zhLabel: "① 建立比例尺",
                  enLabel: "① Build Ratio Scale",
                },
                {
                  id: "forward",
                  zhLabel: "② 面積傳遞推演",
                  enLabel: "② Area Propagation",
                },
              ] as const)
            : ([
                {
                  id: "translate",
                  zhLabel: "① 審題線索",
                  enLabel: "① Clues",
                },
                {
                  id: "backward",
                  zhLabel: "② 從所求倒推",
                  enLabel: "② Backwards",
                },
                {
                  id: "forward",
                  zhLabel: "③ 順向計算",
                  enLabel: "③ Solve",
                },
              ] as const)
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
                    ? tab.id === "forward"
                      ? "border-[#7c3aed] bg-[#7c3aed] text-white shadow-xs"
                      : "border-[#111827] bg-[#111827] text-white shadow-xs"
                    : "border-border bg-white text-foreground hover:bg-muted/70",
                )}
              >
                {zh ? tab.zhLabel : tab.enLabel}
              </button>
            );
          })}
        </div>

        {stage === "ratio-scale" && isRatioArea ? (
          <section className="space-y-2" data-testid="ratio-scale-section">
            <CardStepperBar
              currentIndex={lockedCardIndex}
              total={stageCards.length}
              hasLocked={lockedCardIndex >= 0}
              onPrev={() => stepCard(-1)}
              onNext={() => stepCard(1)}
              onUnlock={() => setLockedCardKey(null)}
              zh={zh}
            />

            {ratioScaleSteps.map((step, idx) => {
              const cardKey = `r:${step.id}`;
              const isLocked = lockedCardKey === cardKey;
              const isExpanded = Boolean(expandedDetailKeys[cardKey]);
              const reasons = resolveCardProofReasons({
                proofReasons: step.proofReasons,
                texts: [
                  step.title["zh-HK"],
                  step.formula["zh-HK"],
                  step.detail["zh-HK"],
                  ...step.reasonChips.map((c) => c.label["zh-HK"]),
                ],
              });
              const formulaLine = buildRatioScaleFormulaLine(step, locale);

              return (
                <article
                  key={step.id}
                  data-card-key={cardKey}
                  data-card-locked={isLocked ? "true" : "false"}
                  onClick={() => toggleCardLock(cardKey)}
                  onMouseEnter={() => setHoveredCardKey(cardKey)}
                  onMouseLeave={() => setHoveredCardKey(null)}
                  className={cn(
                    "cursor-pointer rounded-lg border bg-white px-3 py-2.5 transition-all",
                    isLocked
                      ? "border-indigo-600 bg-indigo-50/25 ring-2 ring-indigo-500/20"
                      : "border-border/80 hover:border-indigo-400",
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
                      <span className="text-xs font-bold text-indigo-700">
                        {CIRCLED_NUMS[idx] || `${idx + 1}.`}
                      </span>
                      <InlineReasonPills
                        reasons={reasons}
                        zh={zh}
                        fallback={stripLatexToUnicode(step.title[locale])}
                      />
                      {isLocked ? (
                        <Lock className="size-3 shrink-0 text-indigo-600" aria-hidden="true" />
                      ) : null}
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      {step.scaleOverlay ? (
                        <button
                          type="button"
                          data-testid={`ratio-pin-${step.id}`}
                          onClick={(event) => {
                            event.stopPropagation();
                            toggleRatioScalePin(step.id);
                          }}
                          className={cn(
                            "inline-flex items-center gap-0.5 rounded border px-1.5 py-0.5 text-[10.5px] font-semibold transition-colors",
                            revealedRatioScaleIds.includes(step.id)
                              ? "border-cyan-600 bg-cyan-600 text-white"
                              : "border-cyan-200 bg-cyan-50 text-cyan-800 hover:bg-cyan-100",
                          )}
                        >
                          <Pin className="size-2.5" aria-hidden="true" />
                          {revealedRatioScaleIds.includes(step.id)
                            ? zh
                              ? "✓ 比例已留圖"
                              : "✓ On Figure"
                            : zh
                              ? "留比例在圖"
                              : "Pin Scale"}
                        </button>
                      ) : null}
                      {qaMode && onOpenQaLogger ? (
                        <button
                          type="button"
                          data-testid={`qa-flag-${cardKey}`}
                          onClick={(event) => {
                            event.stopPropagation();
                            onOpenQaLogger({
                              questionId: prototype.questionId,
                              questionCode,
                              topicTag: topicCode,
                              tabLabel: getStageTabLabel("ratio-scale", true),
                              stepLabel: `比例尺 ${idx + 1}`,
                              originalContent: `${reasons.map((r) => r.zh).join(" / ") || stripLatexToUnicode(step.title["zh-HK"])} | ${formulaLine}`,
                            });
                          }}
                          className="inline-flex shrink-0 items-center gap-0.5 rounded border border-rose-200 bg-rose-50 px-1.5 py-0.5 text-[10.5px] font-semibold text-rose-700 hover:bg-rose-100"
                          title="記一筆 QA 問題"
                        >
                          <Flag className="size-2.5" aria-hidden="true" />
                          記一筆
                        </button>
                      ) : null}
                      <DetailToggleButton
                        expanded={isExpanded}
                        onToggle={() => toggleDetail(cardKey)}
                        zh={zh}
                      />
                    </div>
                  </div>

                  <p
                    data-testid="card-formula-line"
                    className="mt-1.5 font-mono text-[13px] font-semibold leading-5 text-slate-900"
                  >
                    <TriangleAwareText text={formulaLine} />
                  </p>

                  {isExpanded ? (
                    <div
                      data-testid="card-detail-drawer"
                      onClick={(event) => event.stopPropagation()}
                      className="mt-2 space-y-1 border-t border-slate-100 pt-2 text-xs leading-5 text-slate-600"
                    >
                      <p>
                        <RichMathText text={step.detail[locale]} />
                      </p>
                      {step.figureAction ? (
                        <p className="text-[11px] text-muted-foreground">
                          {zh ? "看圖配合：" : "On figure: "}
                          <RichMathText text={step.figureAction[locale]} />
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                </article>
              );
            })}

            <button
              type="button"
              onClick={() => enterStage("forward")}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#7c3aed] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#6d28d9]"
            >
              {zh ? "進入 ② 面積傳遞推演" : "Go to ② Area Propagation"}
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </section>
        ) : null}

        {stage === "translate" ? (
          <section className="space-y-2">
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
              const isExpanded = Boolean(expandedDetailKeys[cardKey]);
              const reasons = resolveCardProofReasons({
                proofReasons: item.proofReasons,
                texts: [
                  item.cue["zh-HK"],
                  item.translation["zh-HK"],
                  ...item.reasonChips.map((c) => c.label["zh-HK"]),
                ],
              });
              const formulaLine = buildTranslateFormulaLine(
                item,
                locale,
                allowedGivenNumbers,
              );

              return (
                <article
                  key={item.id}
                  data-card-key={cardKey}
                  data-card-locked={isLocked ? "true" : "false"}
                  onClick={() => toggleCardLock(cardKey)}
                  onMouseEnter={() => setHoveredCardKey(cardKey)}
                  onMouseLeave={() => setHoveredCardKey(null)}
                  className={cn(
                    "cursor-pointer rounded-lg border bg-white px-3 py-2.5 transition-all",
                    isLocked
                      ? "border-indigo-600 bg-indigo-50/25 ring-2 ring-indigo-500/20"
                      : isLinkedHover
                        ? "border-indigo-500 ring-2 ring-indigo-500/20"
                        : "border-border/80 hover:border-indigo-400",
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
                      <span className="text-xs font-bold text-indigo-700">
                        {CIRCLED_NUMS[idx] || `${idx + 1}.`}
                      </span>
                      <InlineReasonPills
                        reasons={reasons}
                        zh={zh}
                        fallback={zh ? `線索 ${idx + 1}` : `Clue ${idx + 1}`}
                      />
                      {isLocked ? (
                        <Lock className="size-3 shrink-0 text-indigo-600" aria-hidden="true" />
                      ) : null}
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      {qaMode && onOpenQaLogger ? (
                        <button
                          type="button"
                          data-testid={`qa-flag-${cardKey}`}
                          onClick={(event) => {
                            event.stopPropagation();
                            onOpenQaLogger({
                              questionId: prototype.questionId,
                              questionCode,
                              topicTag: topicCode,
                              tabLabel: getStageTabLabel("translate", false),
                              stepLabel: `線索 ${idx + 1}`,
                              originalContent: `${reasons.map((r) => r.zh).join(" / ") || `線索 ${idx + 1}`} | ${formulaLine}`,
                            });
                          }}
                          className="inline-flex shrink-0 items-center gap-0.5 rounded border border-rose-200 bg-rose-50 px-1.5 py-0.5 text-[10.5px] font-semibold text-rose-700 hover:bg-rose-100"
                          title="記一筆 QA 問題"
                        >
                          <Flag className="size-2.5" aria-hidden="true" />
                          記一筆
                        </button>
                      ) : null}
                      <DetailToggleButton
                        expanded={isExpanded}
                        onToggle={() => toggleDetail(cardKey)}
                        zh={zh}
                      />
                    </div>
                  </div>

                  <p
                    data-testid="card-formula-line"
                    className="mt-1.5 font-mono text-[13px] font-semibold leading-5 text-slate-900"
                  >
                    <TriangleAwareText text={formulaLine} />
                  </p>

                  {isExpanded ? (
                    <div
                      data-testid="card-detail-drawer"
                      onClick={(event) => event.stopPropagation()}
                      className="mt-2 space-y-1 border-t border-slate-100 pt-2 text-xs leading-5 text-slate-600"
                    >
                      <p>
                        <RichMathText text={item.translation[locale]} />
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {zh ? "看圖配合：" : "On figure: "}
                        <RichMathText text={item.figureAction[locale]} />
                      </p>
                    </div>
                  ) : null}
                </article>
              );
            })}

            <button
              type="button"
              onClick={() => enterStage("backward")}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#111827] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#111827]/90"
            >
              {zh ? "進入 ② 從所求倒推" : "Go to ② Work Backwards"}
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </section>
        ) : null}

        {stage === "backward" ? (
          <section className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/75 bg-white px-3 py-2">
              <span className="text-xs font-medium text-muted-foreground tabular-nums">
                {zh
                  ? `倒推第 0–${revealedLayer} / ${maxLayer} 層`
                  : `Layers 0–${revealedLayer} / ${maxLayer}`}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={revealedLayer >= maxLayer}
                  onClick={() => {
                    setStemHoverId(null);
                    setHoveredCardKey(null);
                    setRevealedLayer(maxLayer);
                    triggerRevealMarks();
                  }}
                  className="rounded border border-border bg-white px-2.5 py-0.5 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-45"
                >
                  {zh ? "展開全部" : "Reveal All"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStemHoverId(null);
                    setHoveredCardKey(null);
                    setLockedCardKey(null);
                    setRevealedLayer(0);
                  }}
                  className="inline-flex items-center gap-1 rounded border border-border bg-white px-2 py-0.5 text-xs text-muted-foreground hover:bg-muted"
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

            <div className="space-y-2">
              {layers.map(([layerNum, nodes]) => {
                const hasBranches = nodes.some((n) => Boolean(n.branch));
                const isFrontierLayer =
                  layerNum === revealedLayer && revealedLayer < maxLayer;
                const hasOpenBranch = nodes.some((n) => n.kind !== "given");

                return (
                  <div key={layerNum} className="space-y-2">
                    {layerNum > 0 ? (
                      <div className="flex items-center justify-center gap-2 text-[11px] font-medium text-muted-foreground">
                        <span className="h-px flex-1 bg-border" />
                        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-2 py-0.5">
                          <ArrowDown className="size-3 text-[#e11d48]" aria-hidden="true" />
                          {zh ? `倒推第 ${layerNum} 層` : `Layer ${layerNum}`}
                        </span>
                        <span className="h-px flex-1 bg-border" />
                      </div>
                    ) : null}

                    <div
                      className={cn(
                        "grid gap-2",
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
                        const isExpanded = Boolean(expandedDetailKeys[cardKey]);
                        const nodeProofReasons = resolveCardProofReasons({
                          proofReasons: node.proofReasons,
                          texts: [
                            node.targetExpr["zh-HK"],
                            node.move["zh-HK"],
                            ...node.reasonChips.map((c) => c.label["zh-HK"]),
                          ],
                        });
                        const formulaLine = buildBackwardFormulaLine(
                          node,
                          locale,
                          allowedGivenNumbers,
                        );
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
                            onClick={() => toggleCardLock(cardKey)}
                            onMouseEnter={() => setHoveredCardKey(cardKey)}
                            onMouseLeave={() => setHoveredCardKey(null)}
                            className={cn(
                              "flex cursor-pointer flex-col rounded-lg border px-3 py-2.5 transition-all",
                              isLocked
                                ? "border-indigo-600 ring-2 ring-indigo-500/20"
                                : isGoal
                                  ? "border-[#fecdd3] bg-[#fff1f2]/75 hover:border-[#e11d48]"
                                  : isGiven
                                    ? "border-emerald-300 bg-emerald-50/60 hover:border-emerald-500"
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
                            <div className="flex items-start justify-between gap-1.5">
                              <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
                                <span
                                  className={cn(
                                    "rounded px-1.5 py-0.5 text-[10.5px] font-semibold",
                                    isGoal
                                      ? "bg-[#e11d48] text-white"
                                      : isGiven
                                        ? "bg-[#059669] text-white"
                                        : "bg-[#2563eb] text-white",
                                  )}
                                >
                                  {isGoal
                                    ? zh
                                      ? "目標"
                                      : "Goal"
                                    : isGiven
                                      ? zh
                                        ? "✓ 已知"
                                        : "✓ Given"
                                      : node.branch
                                        ? zh
                                          ? `支線 ${node.branch}`
                                          : `Branch ${node.branch}`
                                        : zh
                                          ? "倒推"
                                          : "Step"}
                                </span>
                                {node.unlockAuxOps?.length ? (
                                  <span className="inline-flex items-center gap-0.5 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
                                    <Sparkles className="size-2.5" aria-hidden="true" />
                                    {zh ? "添輔線" : "Aux"}
                                  </span>
                                ) : null}
                                <InlineReasonPills
                                  reasons={nodeProofReasons}
                                  zh={zh}
                                  fallback={node.reasoning?.theorem[locale]}
                                />
                                {isLocked ? (
                                  <Lock
                                    className="size-3 shrink-0 text-indigo-600"
                                    aria-hidden="true"
                                  />
                                ) : null}
                              </div>
                              <div className="flex shrink-0 items-center gap-1">
                                {qaMode && onOpenQaLogger ? (
                                  <button
                                    type="button"
                                    data-testid={`qa-flag-${cardKey}`}
                                    onClick={(event) => {
                                      event.stopPropagation();
                                      onOpenQaLogger({
                                        questionId: prototype.questionId,
                                        questionCode,
                                        topicTag: topicCode,
                                        tabLabel: getStageTabLabel("backward", false),
                                        stepLabel: node.branch
                                          ? `倒推第 ${node.layer} 層 (支線 ${node.branch})`
                                          : `倒推第 ${node.layer} 層`,
                                        originalContent: `${nodeProofReasons.map((r) => r.zh).join(" / ") || node.reasoning?.theorem["zh-HK"] || ""} | ${formulaLine}`,
                                      });
                                    }}
                                    className="inline-flex shrink-0 items-center gap-0.5 rounded border border-rose-200 bg-rose-50 px-1.5 py-0.5 text-[10.5px] font-semibold text-rose-700 hover:bg-rose-100"
                                    title="記一筆 QA 問題"
                                  >
                                    <Flag className="size-2.5" aria-hidden="true" />
                                    記一筆
                                  </button>
                                ) : null}
                                <DetailToggleButton
                                  expanded={isExpanded}
                                  onToggle={() => toggleDetail(cardKey)}
                                  zh={zh}
                                />
                              </div>
                            </div>

                            <p
                              data-testid="card-formula-line"
                              className="mt-1.5 font-mono text-[13px] font-semibold leading-5 text-slate-900"
                            >
                              <TriangleAwareText text={formulaLine} />
                            </p>

                            {isExpanded ? (
                              <div
                                data-testid="card-detail-drawer"
                                onClick={(event) => event.stopPropagation()}
                                className="mt-2 space-y-1 border-t border-slate-200/70 pt-2 text-xs leading-5 text-slate-600"
                              >
                                <p className="font-medium text-foreground">
                                  <RichMathText text={node.questionPrompt[locale]} />
                                </p>
                                <p>
                                  <RichMathText text={node.move[locale]} />
                                </p>
                                {node.needsLabel ? (
                                  <p className="text-[11px] font-medium text-indigo-800">
                                    ⇒ <RichMathText text={node.needsLabel[locale]} />
                                  </p>
                                ) : null}
                              </div>
                            ) : null}

                            {showNextButton ? (
                              <div className="mt-2 flex justify-end border-t border-border/50 pt-2">
                                <button
                                  type="button"
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    setStemHoverId(null);
                                    setHoveredCardKey(null);
                                    setRevealedLayer((current) =>
                                      Math.min(maxLayer, current + 1),
                                    );
                                    triggerRevealMarks();
                                  }}
                                  className="inline-flex items-center gap-1 rounded bg-[#e11d48] px-2.5 py-1 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#be123c]"
                                >
                                  <ArrowDown className="size-3" aria-hidden="true" />
                                  {zh ? "再倒推一層" : "Next Layer"}
                                </button>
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
              <button
                type="button"
                onClick={() => {
                  enterStage("forward");
                  rightPaneRef.current?.scrollTo({ top: 0, behavior: "instant" });
                }}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#7c3aed] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#6d28d9]"
              >
                {zh ? "進入 ③ 順向計算（揭曉數值）" : "Go to ③ Solve (Reveal Values)"}
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </section>
        ) : null}

        {stage === "forward" ? (
          <section className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <CardStepperBar
                  currentIndex={lockedCardIndex}
                  total={stageCards.length}
                  hasLocked={lockedCardIndex >= 0}
                  onPrev={() => stepCard(-1)}
                  onNext={() => stepCard(1)}
                  onUnlock={() => setLockedCardKey(null)}
                  zh={zh}
                />
              </div>
              {pinnedForwardChipIds.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setPinnedForwardChipIds([])}
                  className="shrink-0 rounded-lg border border-[#ddd6fe] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#6d28d9] hover:bg-[#ede9fe]"
                >
                  {zh
                    ? `清除全部訂選 (${pinnedForwardChipIds.length})`
                    : `Clear Pins (${pinnedForwardChipIds.length})`}
                </button>
              ) : null}
            </div>

            {prototype.forwardSteps.map((step) => {
              const cardKey = `f:${step.step}`;
              const isLocked = lockedCardKey === cardKey;
              const isExpanded = Boolean(expandedDetailKeys[cardKey]);
              const stepChipIds = step.reasonChips
                .filter((chip) => Boolean(chip.derivedOverlay))
                .map((chip) => chip.id);
              const hasPinnedInStep = stepChipIds.some((id) =>
                pinnedForwardChipIds.includes(id),
              );
              const allPinnedInStep =
                stepChipIds.length > 0 &&
                stepChipIds.every((id) => pinnedForwardChipIds.includes(id));
              const stepReasons = resolveCardProofReasons({
                proofReasons: step.proofReasons,
                texts: [
                  step.title["zh-HK"],
                  step.explanation["zh-HK"],
                  ...step.reasonChips.map((c) => c.label["zh-HK"]),
                ],
              });

              return (
                <article
                  key={step.step}
                  data-card-key={cardKey}
                  data-card-locked={isLocked ? "true" : "false"}
                  onClick={() => toggleCardLock(cardKey)}
                  onMouseEnter={() => setHoveredCardKey(cardKey)}
                  onMouseLeave={() => setHoveredCardKey(null)}
                  className={cn(
                    "cursor-pointer rounded-lg border px-3 py-2.5 transition-all",
                    isLocked
                      ? "border-[#7c3aed] bg-[#f5f3ff]/40 ring-2 ring-[#7c3aed]/20"
                      : hasPinnedInStep
                        ? "border-[#7c3aed] bg-[#f5f3ff]/30"
                        : "border-border bg-white hover:border-[#7c3aed]",
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
                      <span className="rounded bg-[#7c3aed] px-1.5 py-0.5 text-[11px] font-semibold text-white">
                        {zh ? `第 ${step.step} 步` : `Step ${step.step}`}
                      </span>
                      <InlineReasonPills reasons={stepReasons} zh={zh} />
                      {isLocked ? (
                        <Lock className="size-3 shrink-0 text-[#7c3aed]" aria-hidden="true" />
                      ) : null}
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      {stepChipIds.length > 0 ? (
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            toggleForwardStepPin(step);
                          }}
                          aria-pressed={allPinnedInStep}
                          className={cn(
                            "inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-semibold transition-colors",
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
                      {qaMode && onOpenQaLogger ? (
                        <button
                          type="button"
                          data-testid={`qa-flag-${cardKey}`}
                          onClick={(event) => {
                            event.stopPropagation();
                            const latexText = Array.isArray(step.latex)
                              ? step.latex.join(" ; ")
                              : step.latex;
                            onOpenQaLogger({
                              questionId: prototype.questionId,
                              questionCode,
                              topicTag: topicCode,
                              tabLabel: getStageTabLabel("forward", isRatioArea),
                              stepLabel: `Step ${step.step}`,
                              originalContent: `${stepReasons.map((r) => r.zh).join(" / ") || stripLatexToUnicode(step.title["zh-HK"])} | ${stripLatexToUnicode(latexText)}`,
                            });
                          }}
                          className="inline-flex shrink-0 items-center gap-0.5 rounded border border-rose-200 bg-rose-50 px-1.5 py-0.5 text-[10.5px] font-semibold text-rose-700 hover:bg-rose-100"
                          title="記一筆 QA 問題"
                        >
                          <Flag className="size-2.5" aria-hidden="true" />
                          記一筆
                        </button>
                      ) : null}
                      <DetailToggleButton
                        expanded={isExpanded}
                        onToggle={() => toggleDetail(cardKey)}
                        zh={zh}
                      />
                    </div>
                  </div>

                  <div className="step-prose mt-2 rounded border border-border/50 bg-muted/25 px-2.5 py-1.5 text-sm leading-6">
                    <StepProse tex={step.latex} />
                  </div>

                  {isExpanded ? (
                    <div
                      data-testid="card-detail-drawer"
                      onClick={(event) => event.stopPropagation()}
                      className="mt-2 space-y-1 border-t border-slate-100 pt-2 text-xs leading-5 text-slate-600"
                    >
                      <p className="font-semibold text-foreground">
                        <RichMathText text={step.title[locale]} />
                      </p>
                      <p>
                        <RichMathText text={step.explanation[locale]} />
                      </p>
                    </div>
                  ) : null}
                </article>
              );
            })}

            <details className="rounded-lg border border-emerald-200 bg-emerald-50/55 px-3 py-2 text-xs leading-5">
              <summary className="flex cursor-pointer items-center gap-1.5 font-semibold text-emerald-950">
                <Lightbulb className="size-3.5 text-emerald-700" aria-hidden="true" />
                {zh ? "思路總結與常捉陷阱" : "Takeaway & Common Trap"}
              </summary>
              <div className="mt-2 space-y-2">
                <p className="text-emerald-950/90">
                  <RichMathText text={prototype.takeaway[locale]} />
                </p>
                <p className="rounded border border-amber-200 bg-amber-50 p-2 text-amber-950/90">
                  <span className="font-semibold">{zh ? "常捉陷阱：" : "Trap: "}</span>
                  <RichMathText text={prototype.commonTrap[locale]} />
                </p>
              </div>
            </details>

            <details className="rounded-lg border border-border bg-white px-3 py-2 text-xs">
              <summary className="cursor-pointer font-semibold text-foreground">
                {zh ? "四個選項快核（A/B/C/D）" : "Distractor Check (A/B/C/D)"}
              </summary>
              <ul className="mt-2 space-y-2">
                {prototype.distractors.map((item) => (
                  <li
                    key={item.choice}
                    className={cn(
                      "rounded border p-2 leading-5",
                      item.choice === answerLetter
                        ? "border-emerald-300 bg-emerald-50/60"
                        : "border-border/70 bg-muted/20",
                    )}
                  >
                    <p className="font-medium">
                      <span className="mr-1.5 font-bold">{item.choice}.</span>
                      <RichMathText text={item.why[locale]} />
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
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
