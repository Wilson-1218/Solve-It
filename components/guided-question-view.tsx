"use client";

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Flag,
  HelpCircle,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import {
  LabFigureCanvas,
  type PersistentOverlayItem,
  type QaOffsetCommitPayload,
} from "@/components/lab-figure-canvas";
import { useLocale } from "@/components/locale-provider";
import { RichMathText } from "@/components/rich-math-text";
import type { BankQuestion } from "@/lib/bank/types";
import { buildCinemaCallout } from "@/lib/lab/callout-utils";
import { extractAllowedGivenNumbers } from "@/lib/lab/highlight-sanitize";
import type { QaIssueContext } from "@/lib/lab/qa-store";
import type { CinemaFrame, LabPrototype } from "@/lib/lab/types";
import { cn } from "@/lib/utils";

/** Normalize bank MC choice text so `cm$^{2}$` never splits or leaves a stray space. */
function normalizeChoiceText(raw: string): string {
  return String(raw || "")
    .replace(/\$(\d+(?:\.\d+)?)\$\s*cm\$\^\{?2\}?\$\.?/g, "$$$1\\,\\mathrm{cm}^2$$")
    .replace(/cm\$\^\{?2\}?\$/g, "$\\mathrm{cm}^2$")
    .replace(/\.\s*$/, "")
    .trim();
}

/** Render KaTeX inline math seamlessly (falling back to clean Unicode if no TeX delimiters). */
function CinemaFormulaText({ text }: { text: string }) {
  if (/\$|\\\(|\\\[/.test(text)) {
    return <RichMathText text={text} />;
  }
  const tokens = text.split(/(△|\b\d+(?:\.\d+)?\s*cm²)/g);
  return (
    <>
      {tokens.map((tok, i) => {
        if (tok === "△") {
          return (
            <span
              key={i}
              className="inline-block text-[1.22em] leading-none font-normal align-[-0.04em]"
            >
              △
            </span>
          );
        }
        if (/cm²$/.test(tok)) {
          return (
            <span key={i} className="whitespace-nowrap">
              {tok.replace(/\s+cm²$/, " cm²")}
            </span>
          );
        }
        return <span key={i}>{tok}</span>;
      })}
    </>
  );
}

function dedupeAuxOps(ops: Array<Record<string, unknown>>): Array<Record<string, unknown>> {
  const seen = new Set<string>();
  const out: Array<Record<string, unknown>> = [];
  for (const op of ops) {
    const key = JSON.stringify(op);
    if (!seen.has(key)) {
      seen.add(key);
      out.push(op);
    }
  }
  return out;
}

export function GuidedQuestionView({
  prototype,
  question,
  initialPickedChoice = null,
  pickedChoice: controlledPickedChoice,
  onPickChoice,
  embedded = false,
  onNextQuestion,
  qaMode = false,
  qaStressTest = false,
  qaOffsets,
  onQaOffsetCommit,
  onOpenQaLogger,
}: {
  prototype: LabPrototype;
  question: BankQuestion;
  initialPickedChoice?: string | null;
  pickedChoice?: string | null;
  onPickChoice?: (choiceLabel: string) => void;
  /** True when embedded inside /papers or /topics rather than full-viewport /lab */
  embedded?: boolean;
  /** Optional legacy prop kept for caller compatibility */
  showOfficialMarkingToggle?: boolean;
  onNextQuestion?: () => void;
  qaMode?: boolean;
  qaStressTest?: boolean;
  qaOffsets?: Record<string, { dx: number; dy: number }>;
  onQaOffsetCommit?: (payload: QaOffsetCommitPayload) => void;
  onOpenQaLogger?: (ctx: QaIssueContext) => void;
}) {
  const { locale, questionLocale, studyLangMode } = useLocale();
  const zh = locale === "zh-HK";
  // Explanation & non-theorem figure label locale: pure ZH in `zh` & `en-q-zh-exp`, pure EN in `en`
  const explainLocale: "zh-HK" | "en" = studyLangMode === "en" ? "en" : "zh-HK";
  const stemLocale: "zh-HK" | "en" = questionLocale;

  const frames = prototype.frames;
  const totalFrames = frames.length; // Frame 0 = Original Figure; Frames 1..totalFrames = prototype.frames[0..N-1]
  const setupFrames = useMemo(
    () =>
      frames
        .map((frame, i) => ({ frame, frameNo: i + 1 }))
        .filter((x) => x.frame.phase === "setup"),
    [frames],
  );
  const solveFrames = useMemo(
    () =>
      frames
        .map((frame, i) => ({ frame, frameNo: i + 1 }))
        .filter((x) => x.frame.phase === "solve"),
    [frames],
  );
  const lastSetupFrameNo = setupFrames[setupFrames.length - 1]?.frameNo ?? 0;
  const firstSolveFrameNo = solveFrames[0]?.frameNo ?? totalFrames + 1;

  const stressOnMount = Boolean(qaMode && qaStressTest);
  const [frameNo, setFrameNo] = useState<number>(() => (stressOnMount ? totalFrames : 0));
  const [maxReachedFrameNo, setMaxReachedFrameNo] = useState<number>(() =>
    stressOnMount ? totalFrames : 0,
  );
  const [cinemaViewMode, setCinemaViewMode] = useState<"original" | "givens" | "step">(() =>
    stressOnMount ? "step" : "original",
  );
  const [solvedCheckpoints, setSolvedCheckpoints] = useState<Record<string, boolean>>({});
  const [checkpointSelections, setCheckpointSelections] = useState<Record<string, string>>({});
  const [stemHoverId, setStemHoverId] = useState<string | null>(null);
  const [revealMarksNonce, setRevealMarksNonce] = useState(0);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [lockNotice, setLockNotice] = useState<string | null>(null);
  const [localPickedChoice, setLocalPickedChoice] = useState<string | null>(
    () => initialPickedChoice,
  );
  const pickedChoice =
    controlledPickedChoice !== undefined ? controlledPickedChoice : localPickedChoice;

  const lockNoticeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (lockNoticeTimerRef.current) window.clearTimeout(lockNoticeTimerRef.current);
    };
  }, []);

  // When QA Stress Test toggles ON live, jump to final frame so all marks & overlays are visible
  const prevStressRef = useRef(stressOnMount);
  useEffect(() => {
    const activeStress = Boolean(qaMode && qaStressTest);
    if (activeStress && !prevStressRef.current) {
      setFrameNo(totalFrames);
      setMaxReachedFrameNo(totalFrames);
      setCinemaViewMode("step");
      setRevealMarksNonce((n) => n + 1);
    }
    prevStressRef.current = activeStress;
  }, [qaMode, qaStressTest, totalFrames]);

  const showLockNotice = useCallback((msg: string) => {
    setLockNotice(msg);
    if (lockNoticeTimerRef.current) window.clearTimeout(lockNoticeTimerRef.current);
    lockNoticeTimerRef.current = window.setTimeout(() => setLockNotice(null), 2600);
  }, []);

  // Determine the earliest unsolved checkpoint frame number (blocks jumping past it unless QA mode)
  const firstUnsolvedCheckpointFrameNo = useMemo(() => {
    if (qaMode) return null;
    for (let i = 0; i < frames.length; i += 1) {
      const cp = frames[i].checkpoint;
      if (cp && !solvedCheckpoints[cp.id]) {
        return i + 1;
      }
    }
    return null;
  }, [frames, solvedCheckpoints, qaMode]);

  // All setup checkpoints must be solved AND student must step through to the end of Part 1 (lastSetupFrameNo) before Part 2 unlocks
  const part2Unlocked = useMemo(() => {
    if (qaMode) return true;
    for (const { frame } of setupFrames) {
      if (frame.checkpoint && !solvedCheckpoints[frame.checkpoint.id]) {
        return false;
      }
    }
    return maxReachedFrameNo >= lastSetupFrameNo;
  }, [setupFrames, solvedCheckpoints, maxReachedFrameNo, lastSetupFrameNo, qaMode]);

  const currentFrame: CinemaFrame | null = frameNo > 0 ? frames[frameNo - 1] || null : null;
  const activeCheckpoint = currentFrame?.checkpoint || null;
  const isBlockedOnCheckpoint = Boolean(
    activeCheckpoint && !solvedCheckpoints[activeCheckpoint.id] && !qaMode,
  );
  const reachedFinalFrame = frameNo >= totalFrames;

  const goToFrame = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(totalFrames, target));
      if (clamped > frameNo) {
        if (firstUnsolvedCheckpointFrameNo !== null && clamped > firstUnsolvedCheckpointFrameNo) {
          showLockNotice(
            zh
              ? "先完成上半場的「動動腦」小提問，即可解鎖後續步驟！"
              : "Answer the quick checkpoint first to unlock the next steps!",
          );
          if (frameNo < firstUnsolvedCheckpointFrameNo) {
            setFrameNo(firstUnsolvedCheckpointFrameNo);
            setMaxReachedFrameNo((prev) => Math.max(prev, firstUnsolvedCheckpointFrameNo));
            setCinemaViewMode("step");
            setRevealMarksNonce((n) => n + 1);
          }
          return;
        }
        if (clamped >= firstSolveFrameNo && !part2Unlocked) {
          showLockNotice(
            zh
              ? `請先完整播至上半場第 ${lastSetupFrameNo} 步，即可解鎖下半場計算！`
              : `Step through Part 1 (up to step ${lastSetupFrameNo}) to unlock Part 2!`,
          );
          return;
        }
      }
      setLockNotice(null);
      setStemHoverId(null);
      setFrameNo(clamped);
      setMaxReachedFrameNo((prev) => Math.max(prev, clamped));
      setCinemaViewMode(clamped > 0 ? "step" : "original");
      if (clamped > 0) {
        setRevealMarksNonce((n) => n + 1);
      }
    },
    [
      totalFrames,
      frameNo,
      firstUnsolvedCheckpointFrameNo,
      firstSolveFrameNo,
      lastSetupFrameNo,
      part2Unlocked,
      showLockNotice,
      zh,
    ],
  );

  const handleNext = useCallback(() => {
    if (frameNo >= totalFrames) return;
    if (isBlockedOnCheckpoint) {
      showLockNotice(
        zh ? "請先點選下方一個選項再繼續！" : "Pick an option below before continuing!",
      );
      return;
    }
    goToFrame(frameNo + 1);
  }, [frameNo, totalFrames, isBlockedOnCheckpoint, goToFrame, showLockNotice, zh]);

  const handlePrev = useCallback(() => {
    if (frameNo <= 0) return;
    goToFrame(frameNo - 1);
  }, [frameNo, goToFrame]);

  const handleCheckpointPick = useCallback(
    (checkpointId: string, optionId: string, correct: boolean) => {
      setCheckpointSelections((prev) => ({ ...prev, [checkpointId]: optionId }));
      if (correct) {
        setLockNotice(null);
        setSolvedCheckpoints((prev) => ({ ...prev, [checkpointId]: true }));
      }
    },
    [],
  );

  // Keyboard shortcuts: ArrowRight / Space = next, ArrowLeft = prev
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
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
      if (summaryOpen) {
        if (event.key === "Escape") setSummaryOpen(false);
        return;
      }
      if (event.key === "ArrowRight" || event.key === " ") {
        // Don't hijack Space if user focused a button
        if (event.key === " " && target?.tagName === "BUTTON") return;
        event.preventDefault();
        handleNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        handlePrev();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleNext, handlePrev, summaryOpen]);

  // Allowed stem-given numbers (strictly from pure givenHighlights + stem)
  const allowedGivenNumbers = useMemo(
    () =>
      extractAllowedGivenNumbers(prototype.givenHighlights, [
        question.stem,
        question.stemZh,
      ]),
    [prototype.givenHighlights, question.stem, question.stemZh],
  );

  // All auxiliary ops across the entire script (for fixedCrop stability so canvas never shifts!)
  const allPossibleMarkOps = useMemo(
    () => dedupeAuxOps(frames.flatMap((f) => f.unlockAuxOps || [])),
    [frames],
  );

  // Pure stem givens ONLY (for [📌 標出已知] — strictly zero aux lines, zero deductions!)
  const pureGivensPersistentItems = useMemo<PersistentOverlayItem[]>(() => {
    const out: PersistentOverlayItem[] = [];
    for (const [gid, spec] of Object.entries(prototype.givenHighlights)) {
      out.push({
        id: `given-${gid}`,
        highlightId: spec.id,
        overlay: {
          polygons: spec.polygons,
          segments: spec.segments,
          angles: spec.angles,
          circleArcs: spec.circleArcs,
          points: spec.points,
        },
      });
    }
    const tgt = prototype.targetHighlight;
    out.push({
      id: `given-${tgt.id}`,
      highlightId: tgt.id,
      overlay: {
        polygons: tgt.polygons,
        segments: tgt.segments,
        angles: tgt.angles,
        circleArcs: tgt.circleArcs,
        points: tgt.points,
      },
    });
    return out;
  }, [prototype.givenHighlights, prototype.targetHighlight]);

  // Active auxiliary ops unlocked up to current frameNo (only in "step" mode — NEVER in "original" or "givens"!)
  const activeMarkOps = useMemo(() => {
    if (frameNo <= 0 || cinemaViewMode !== "step") return [];
    return dedupeAuxOps(frames.slice(0, frameNo).flatMap((f) => f.unlockAuxOps || []));
  }, [frames, frameNo, cinemaViewMode]);

  const auxSegmentCount = useMemo(
    () => activeMarkOps.filter((op) => op.op === "addSegment").length,
    [activeMarkOps],
  );

  // Cumulative persistent overlays: pure givens in "givens" mode, Frame 1..frameNo in "step" mode, empty in "original"
  const persistentItems = useMemo<PersistentOverlayItem[]>(() => {
    if (cinemaViewMode === "original") return [];
    if (cinemaViewMode === "givens") return pureGivensPersistentItems;
    if (frameNo <= 0) return [];
    const suppressList = frames[frameNo - 1]?.suppressPersistent || [];
    const suppressedAngles = new Set(
      suppressList
        .filter((s): s is Extract<typeof s, { kind: "angle" }> => s.kind === "angle")
        .map((s) => `${s.vertex}:${[s.arm1, s.arm2].sort().join("-")}`),
    );
    const suppressedPolys = new Set(
      suppressList
        .filter((s): s is Extract<typeof s, { kind: "polygon" }> => s.kind === "polygon")
        .map((s) => [...s.points].sort().join("-")),
    );
    const out: PersistentOverlayItem[] = [];
    for (let i = 0; i < frameNo; i += 1) {
      const f = frames[i];
      if (!f.persistOverlay) continue;
      const overlay =
        suppressedAngles.size > 0 || suppressedPolys.size > 0
          ? {
              ...f.persistOverlay,
              angles: f.persistOverlay.angles?.filter(
                (a) => !suppressedAngles.has(`${a.vertex}:${[a.arm1, a.arm2].sort().join("-")}`),
              ),
              polygons: f.persistOverlay.polygons?.filter(
                (p) => !suppressedPolys.has([...p.points].sort().join("-")),
              ),
            }
          : f.persistOverlay;
      out.push({
        id: `persist-${f.id}`,
        highlightId: f.highlight.id,
        overlay,
        isRatioScale: Boolean(f.isRatioScalePersist),
      });
    }
    return out;
  }, [frames, frameNo, cinemaViewMode, pureGivensPersistentItems]);

  // Active highlight: stem hover takes strict priority with pure givenHighlight; otherwise shown only in "step" mode
  const activeHighlight = useMemo(() => {
    if (stemHoverId === "__target__") {
      return prototype.targetHighlight;
    }
    if (stemHoverId && prototype.givenHighlights[stemHoverId]) {
      return prototype.givenHighlights[stemHoverId];
    }
    if (cinemaViewMode !== "step") return null;
    return currentFrame ? currentFrame.highlight : null;
  }, [stemHoverId, prototype.targetHighlight, prototype.givenHighlights, cinemaViewMode, currentFrame]);

  // Docked outer theorem plaque (hidden during stem hover or when peeking Original / Givens-Only)
  const activeCallout = useMemo(() => {
    if (stemHoverId || cinemaViewMode !== "step" || !currentFrame) return null;
    return buildCinemaCallout(currentFrame.callout, studyLangMode);
  }, [stemHoverId, cinemaViewMode, currentFrame, studyLangMode]);

  const canvasStage =
    stemHoverId || cinemaViewMode !== "step"
      ? "setup"
      : currentFrame
        ? currentFrame.phase === "solve"
          ? "solve"
          : prototype.strategy === "ratio-area"
            ? "ratio-scale"
            : "setup"
        : prototype.strategy === "ratio-area"
          ? "ratio-scale"
          : "setup";

  const choices = useMemo(
    () =>
      stemLocale === "zh-HK" && question.choicesZh?.length
        ? question.choicesZh
        : question.choices || [],
    [stemLocale, question.choicesZh, question.choices],
  );
  const answerLetter = (question.answer || "").trim().toUpperCase();
  const pickedLetter = pickedChoice?.replace(/[^A-D]/gi, "").toUpperCase() || "";
  const sectionLabel =
    stemLocale === "zh-HK"
      ? question.sectionZh || question.section
      : `Section ${question.section}`;
  const questionCode = `${question.year} ${question.paper} Q${question.qNo}`;
  const topicCode = prototype.topicIds?.[0] || "";

  const currentStepLabel = useMemo(() => {
    if (frameNo === 0) return "Frame 0 (原題圖)";
    if (!currentFrame) return `Frame ${frameNo}`;
    const partName =
      currentFrame.phase === "setup"
        ? prototype.partLabels.setup["zh-HK"]
        : prototype.partLabels.solve["zh-HK"];
    return `${partName} · Frame ${frameNo}/${totalFrames}`;
  }, [frameNo, currentFrame, prototype.partLabels, totalFrames]);

  const handleQaQuickFlag = useCallback(() => {
    if (!onOpenQaLogger) return;
    onOpenQaLogger({
      questionId: prototype.questionId,
      questionCode,
      topicTag: topicCode,
      tabLabel:
        currentFrame?.phase === "solve"
          ? prototype.partLabels.solve["zh-HK"]
          : prototype.partLabels.setup["zh-HK"],
      stepLabel: currentStepLabel,
      originalContent: currentFrame
        ? `${currentFrame.subtitle["zh-HK"]} | ${currentFrame.formula?.["zh-HK"] || ""}`
        : prototype.title["zh-HK"],
    });
  }, [
    onOpenQaLogger,
    prototype,
    questionCode,
    topicCode,
    currentFrame,
    currentStepLabel,
  ]);

  const isRatioArea = prototype.strategy === "ratio-area";

  const cinemaStageBadge = useMemo<{
    label: string;
    tone: "neutral" | "setup-backwards" | "setup-ratio" | "solve";
  }>(() => {
    if (frameNo === 0 || !currentFrame) {
      return {
        label: zh ? "審題原圖" : "Problem View",
        tone: "neutral",
      };
    }
    if (currentFrame.phase === "setup") {
      return isRatioArea
        ? {
            label: zh ? "建比例尺中" : "Building Scale",
            tone: "setup-ratio",
          }
        : {
            label: zh ? "倒推中" : "Reverse Thinking",
            tone: "setup-backwards",
          };
    }
    return isRatioArea
      ? {
          label: zh ? "面積傳遞中" : "Area Propagation",
          tone: "solve",
        }
      : {
          label: zh ? "順推計算中" : "Forward Calc",
          tone: "solve",
        };
  }, [frameNo, currentFrame, isRatioArea, zh]);

  return (
    <div
      data-testid="cinema-stage-root"
      data-strategy={prototype.strategy}
      data-frame={frameNo}
      className={cn(
        "mx-auto flex w-full max-w-[1360px] flex-col gap-2",
        embedded ? "h-[min(calc(100dvh-100px),740px)]" : "h-full min-h-0 flex-1",
      )}
    >
      {/* ── BAND 1 (~18%): Compact Stem Bar + 4 Horizontal MC Choices ─────── */}
      <section
        data-testid="cinema-top-bar"
        className="shrink-0 rounded-xl border border-border/80 bg-white px-3.5 py-2 shadow-2xs"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-muted-foreground">
              <span className="font-semibold text-foreground">
                {questionCode} · {sectionLabel}
              </span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10.5px] font-semibold",
                  isRatioArea
                    ? "bg-cyan-50 text-cyan-800"
                    : "bg-indigo-50 text-indigo-800",
                )}
              >
                {prototype.badge[explainLocale]}
              </span>
              <span className="hidden text-[10.5px] text-slate-400 sm:inline">
                {zh ? "· 滑鼠移過螢光條件對照下圖已知" : "· Hover highlighted givens to locate on figure"}
              </span>
            </div>

            <p
              data-testid="cinema-stem"
              className="mt-1 text-[13.5px] leading-[1.55] text-slate-900 sm:text-[14px]"
            >
              {prototype.stemSegments.map((seg, idx) => {
                const hoverKey = seg.isTarget ? "__target__" : seg.givenId;
                const text = seg.text[stemLocale];
                if (!hoverKey) {
                  if (!/\$|\\\(|\\\[/.test(text)) {
                    return <Fragment key={idx}>{text}</Fragment>;
                  }
                  return <RichMathText key={idx} text={text} />;
                }
                const active = stemHoverId === hoverKey;
                return (
                  <span
                    key={idx}
                    tabIndex={0}
                    data-stem-given={hoverKey}
                    onMouseEnter={() => setStemHoverId(hoverKey)}
                    onMouseLeave={() => setStemHoverId(null)}
                    onFocus={() => setStemHoverId(hoverKey)}
                    onBlur={() => setStemHoverId(null)}
                    className={cn(
                      "mx-0.5 cursor-pointer rounded px-1 py-0.5 transition-colors [box-decoration-break:clone]",
                      seg.isTarget
                        ? active
                          ? "bg-[#ffe4e6] font-semibold text-[#be123c] underline decoration-[#e11d48] decoration-wavy underline-offset-3"
                          : "bg-[#fff1f2] font-semibold text-[#be123c] underline decoration-[#e11d48]/60 decoration-wavy underline-offset-3 hover:bg-[#ffe4e6]"
                        : active
                          ? "bg-blue-100 text-blue-950"
                          : "bg-blue-50/85 underline decoration-blue-400/50 decoration-dotted underline-offset-3 hover:bg-blue-100/90",
                    )}
                  >
                    <RichMathText text={text} />
                  </span>
                );
              })}
            </p>
          </div>
        </div>

        {choices.length > 0 ? (
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <ul
              data-testid="cinema-mc-row"
              className="grid flex-1 grid-cols-2 gap-1.5 sm:grid-cols-4"
            >
              {choices.map((choice) => {
                const letter = choice.label.replace(/[^A-D]/gi, "").toUpperCase();
                const picked = pickedLetter === letter;
                const isAnswer = letter === answerLetter;
                const right = reachedFinalFrame && isAnswer;
                const wrong = reachedFinalFrame && picked && !isAnswer;
                const pendingGuess = !reachedFinalFrame && picked;
                const cleanText = normalizeChoiceText(choice.text);
                return (
                  <li key={choice.label}>
                    <button
                      type="button"
                      data-testid={`mc-choice-${letter}`}
                      data-revealed-answer={right ? "true" : undefined}
                      aria-pressed={picked}
                      onClick={() => {
                        setLocalPickedChoice(choice.label);
                        onPickChoice?.(choice.label);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between gap-1.5 rounded-lg border px-2.5 py-1 text-left text-xs font-medium transition-all sm:text-[13px]",
                        right
                          ? "border-emerald-600 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500/35"
                          : wrong
                            ? "border-rose-500 bg-rose-50 text-rose-900"
                            : pendingGuess
                              ? "border-indigo-500 bg-indigo-50/80 text-indigo-950"
                              : "border-border bg-slate-50/50 text-slate-800 hover:border-slate-400 hover:bg-white",
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-1.5">
                        <span className="shrink-0 font-bold">{choice.label}</span>
                        <span className="min-w-0 truncate whitespace-nowrap">
                          <RichMathText text={cleanText} />
                        </span>
                      </span>
                      {right ? (
                        <CheckCircle2
                          className="size-3.5 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>

            {pickedLetter ? (
              <div
                data-testid="cinema-mc-feedback"
                className={cn(
                  "shrink-0 rounded-lg border px-2.5 py-1 text-[11.5px] font-semibold",
                  !reachedFinalFrame
                    ? "border-amber-200 bg-amber-50 text-amber-900"
                    : pickedLetter === answerLetter
                      ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                      : "border-rose-300 bg-rose-50 text-rose-900",
                )}
              >
                {!reachedFinalFrame
                  ? zh
                    ? `已記下猜測 ${pickedLetter} · 播至最後一步核對答案`
                    : `Guess ${pickedLetter} noted · finish steps to check`
                  : pickedLetter === answerLetter
                    ? zh
                      ? `✓ 答對（選 ${answerLetter}）`
                      : `✓ Correct (${answerLetter})`
                    : zh
                      ? `正確答案為 ${answerLetter}，再核對最後一步！`
                      : `Answer is ${answerLetter} — review the final step!`}
              </div>
            ) : reachedFinalFrame && answerLetter ? (
              <div
                data-testid="cinema-mc-feedback"
                className="shrink-0 rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11.5px] font-semibold text-emerald-900"
              >
                {zh ? `✓ 正確答案：${answerLetter}` : `✓ Answer: ${answerLetter}`}
              </div>
            ) : null}
          </div>
        ) : null}
      </section>

      {/* ── BAND 2 (~64%): Full-Width Big Figure Main Stage ───────────────── */}
      <section
        data-testid="cinema-figure-stage"
        className="flex min-h-0 flex-1 flex-col overflow-hidden"
      >
        <LabFigureCanvas
          key={prototype.id}
          templateOps={question.figure?.ops || []}
          allPossibleMarkOps={allPossibleMarkOps}
          activeMarkOps={activeMarkOps}
          persistentItems={persistentItems}
          directMarkCount={persistentItems.length}
          auxLineCount={auxSegmentCount}
          activeHighlight={activeHighlight}
          stage={canvasStage}
          allowedGivenNumbers={allowedGivenNumbers}
          callout={activeCallout}
          isPinned={false}
          onClearPin={() => {}}
          locale={explainLocale}
          labelLocale={explainLocale}
          cinemaMode
          cinemaViewMode={cinemaViewMode}
          onCinemaViewModeChange={setCinemaViewMode}
          cinemaStageBadge={cinemaStageBadge}
          vertexLabelOffsets={prototype.vertexLabelOffsets}
          hasStepLayer={frameNo > 0}
          givenMarkCount={pureGivensPersistentItems.length}
          defaultShowMarks={stressOnMount}
          revealMarksNonce={revealMarksNonce}
          qaMode={qaMode}
          qaOffsets={qaOffsets}
          onQaOffsetCommit={onQaOffsetCommit}
          onQaQuickFlag={qaMode && onOpenQaLogger ? handleQaQuickFlag : undefined}
        />
      </section>

      {/* ── BAND 3 (~18%): Movie Subtitle + KaTeX Formula + 2-Segment Playback Bar ─ */}
      <section
        data-testid="cinema-bottom-console"
        className="shrink-0 rounded-xl border border-slate-200/90 bg-white px-3.5 py-1.5 shadow-2xs"
      >
        {/* Fixed-height Subtitle / Checkpoint Row */}
        <div
          data-testid="cinema-subtitle-area"
          className="flex min-h-[54px] flex-col justify-center gap-1"
        >
          {frameNo === 0 ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="shrink-0 rounded bg-slate-900 px-1.5 py-0.5 text-[10.5px] font-bold text-white">
                    {zh ? "原題圖" : "Original"}
                  </span>
                  <p className="text-[13.5px] font-medium text-slate-800">
                    {zh
                      ? "先觀察原題圖形，可點左上「標出已知」或「試試看」自己先畫畫，準備好按「開始推演」！"
                      : "Inspect the clean figure first — click Mark Givens or Try it to sketch, then press Start!"}
                  </p>
                </div>
                <p className="text-[11.5px] text-slate-500">
                  {isRatioArea
                    ? zh
                      ? "上半場只建立邊長比例尺（零劇透），下半場逐幀面積傳遞 · 支援鍵盤 ← / →"
                      : "Part 1 builds the edge ratio scale (zero spoilers), Part 2 propagates areas · Keys: ← / →"
                    : zh
                      ? "上半場只做思路佈局（零劇透），下半場逐幀順推計算 · 支援鍵盤 ← / →"
                      : "Part 1 plans backwards (zero spoilers), Part 2 solves forward · Keys: ← / →"}
                </p>
              </div>
            </div>
          ) : currentFrame && activeCheckpoint ? (
            (() => {
              const cpSolved = Boolean(solvedCheckpoints[activeCheckpoint.id]);
              const pickedOptId = checkpointSelections[activeCheckpoint.id];
              const pickedOpt = activeCheckpoint.options.find((o) => o.id === pickedOptId) || null;
              const correctOpt = activeCheckpoint.options.find((o) => o.correct) || null;
              return (
                <div
                  data-testid={cpSolved ? "cinema-checkpoint-solved" : "cinema-checkpoint"}
                  className="space-y-1"
                >
                  {/* Premise subtitle is ALWAYS retained above the checkpoint */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        "shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold text-white",
                        isRatioArea ? "bg-cyan-700" : "bg-indigo-700",
                      )}
                    >
                      {prototype.partLabels.setup[explainLocale]}
                    </span>
                    <p
                      data-testid="cinema-subtitle-text"
                      className="min-w-0 flex-1 text-[12.5px] leading-snug font-medium text-slate-800"
                    >
                      <CinemaFormulaText text={currentFrame.subtitle[explainLocale]} />
                    </p>
                    {qaMode && onOpenQaLogger ? (
                      <button
                        type="button"
                        onClick={handleQaQuickFlag}
                        className="inline-flex shrink-0 items-center gap-1 rounded border border-rose-200 bg-rose-50 px-1.5 py-0.5 text-[10.5px] font-semibold text-rose-700 hover:bg-rose-100"
                      >
                        <Flag className="size-2.5" aria-hidden="true" />
                        記一筆
                      </button>
                    ) : null}
                  </div>

                  {cpSolved && correctOpt ? (
                    <div
                      data-testid="checkpoint-solved-banner"
                      className="flex flex-wrap items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50/85 px-2.5 py-1 text-[12.5px] leading-snug text-emerald-950"
                    >
                      <span className="inline-flex shrink-0 items-center gap-1 font-bold text-emerald-700">
                        <CheckCircle2 className="size-3.5" aria-hidden="true" />
                        {zh ? "正確" : "Confirmed"}
                      </span>
                      <span className="font-semibold">
                        <CinemaFormulaText text={correctOpt.label[explainLocale]} />
                      </span>
                      <span className="text-emerald-800">
                        — <CinemaFormulaText text={correctOpt.hint[explainLocale]} />
                      </span>
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex shrink-0 items-center gap-1 rounded bg-amber-100 px-1.5 py-0.5 text-[10.5px] font-bold text-amber-900">
                          <HelpCircle className="size-3" aria-hidden="true" />
                          {zh ? "關鍵思考" : "Checkpoint"}
                        </span>
                        <p className="text-[12.5px] leading-snug font-semibold text-slate-900">
                          <CinemaFormulaText text={activeCheckpoint.prompt[explainLocale]} />
                        </p>
                        {pickedOpt && !pickedOpt.correct ? (
                          <span
                            data-testid="checkpoint-feedback"
                            className="rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-800"
                          >
                            <CinemaFormulaText text={pickedOpt.hint[explainLocale]} />
                          </span>
                        ) : null}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {activeCheckpoint.options.map((opt) => {
                          const isWrongPicked = pickedOptId === opt.id && !opt.correct;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              data-testid={`checkpoint-opt-${opt.id}`}
                              onClick={() =>
                                handleCheckpointPick(activeCheckpoint.id, opt.id, opt.correct)
                              }
                              className={cn(
                                "rounded-lg border px-2.5 py-0.5 text-xs font-semibold transition-all sm:text-[12.5px]",
                                isWrongPicked
                                  ? "border-rose-400 bg-rose-50 text-rose-800"
                                  : "border-indigo-200 bg-indigo-50/70 text-indigo-950 hover:border-indigo-500 hover:bg-indigo-100/80",
                              )}
                            >
                              <CinemaFormulaText text={opt.label[explainLocale]} />
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              );
            })()
          ) : currentFrame ? (
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "shrink-0 rounded px-2 py-0.5 text-[10.5px] font-bold text-white",
                    currentFrame.phase === "solve"
                      ? "bg-[#7c3aed]"
                      : isRatioArea
                        ? "bg-cyan-700"
                        : "bg-indigo-700",
                  )}
                >
                  {currentFrame.phase === "solve"
                    ? prototype.partLabels.solve[explainLocale]
                    : prototype.partLabels.setup[explainLocale]}
                </span>
                <p
                  data-testid="cinema-subtitle-text"
                  className="min-w-0 flex-1 text-[13px] font-medium text-slate-800 sm:text-[13.5px]"
                >
                  <CinemaFormulaText text={currentFrame.subtitle[explainLocale]} />
                </p>
                {qaMode && onOpenQaLogger ? (
                  <button
                    type="button"
                    onClick={handleQaQuickFlag}
                    className="inline-flex shrink-0 items-center gap-1 rounded border border-rose-200 bg-rose-50 px-1.5 py-0.5 text-[10.5px] font-semibold text-rose-700 hover:bg-rose-100"
                  >
                    <Flag className="size-2.5" aria-hidden="true" />
                    記一筆
                  </button>
                ) : null}
              </div>

              {currentFrame.visualRatioAlign ? (
                <div
                  data-testid="cinema-ratio-align"
                  className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] text-slate-900"
                >
                  {currentFrame.visualRatioAlign.map((row, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 rounded-md bg-slate-50 px-2.5 py-0.5 ring-1 ring-slate-200/80"
                    >
                      <RichMathText text={`$${row.left}$`} />
                      <span className="rounded bg-amber-100 px-1.5 py-0.2 text-[11.5px] font-bold text-amber-900">
                        <RichMathText text={`$${row.multiplier} \\longrightarrow$`} />
                      </span>
                      <span className="inline-flex items-center gap-0.5">
                        {row.right.split(row.highlightToken).map((part, pIdx, arr) => (
                          <span key={pIdx} className="inline-flex items-center">
                            {part ? <RichMathText text={`$${part}$`} /> : null}
                            {pIdx < arr.length - 1 ? (
                              <span className="mx-0.5 rounded bg-cyan-100 px-1 font-semibold text-cyan-900">
                                <RichMathText text={`$${row.highlightToken}$`} />
                              </span>
                            ) : null}
                          </span>
                        ))}
                      </span>
                    </span>
                  ))}
                </div>
              ) : currentFrame.formula ? (
                <div
                  data-testid="cinema-formula-line"
                  className="text-[14px] leading-snug text-slate-950 sm:text-[15px]"
                >
                  <CinemaFormulaText text={currentFrame.formula[explainLocale]} />
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* 2-Segment YouTube-Style Cinema Playback Bar */}
        <div
          data-testid="cinema-playback-bar"
          className="mt-1.5 flex items-center gap-2.5 border-t border-slate-100 pt-1.5"
        >
          <button
            type="button"
            data-testid="cinema-prev"
            disabled={frameNo <= 0}
            onClick={handlePrev}
            className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-border bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{zh ? "上一步" : "Back"}</span>
          </button>

          {/* 2-Segment Chapter Scrubber */}
          <div className="flex min-w-0 flex-1 items-center gap-2">
            {/* Frame 0 Original Dot */}
            <button
              type="button"
              data-testid="cinema-dot-0"
              onClick={() => goToFrame(0)}
              title={zh ? "原題圖" : "Original Figure"}
              className={cn(
                "shrink-0 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold transition-colors",
                frameNo === 0
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-400",
              )}
            >
              {zh ? "原圖" : "Orig"}
            </button>

            {/* Segment 1: Setup / Build Ratio Scale */}
            <div
              data-testid="cinema-segment-setup"
              className="flex min-w-0 flex-1 items-center gap-1.5 rounded-lg bg-slate-50/90 px-2 py-1 ring-1 ring-slate-200/70"
            >
              <span
                className={cn(
                  "hidden shrink-0 text-[10.5px] font-bold md:inline",
                  isRatioArea ? "text-cyan-800" : "text-indigo-800",
                )}
              >
                {prototype.partLabels.setup[explainLocale]}
              </span>
              <div className="flex flex-1 items-center gap-1">
                {setupFrames.map(({ frame, frameNo: fNo }) => {
                  const isCurrent = frameNo === fNo;
                  const isPast = frameNo > fNo;
                  const locked =
                    firstUnsolvedCheckpointFrameNo !== null &&
                    fNo > firstUnsolvedCheckpointFrameNo;
                  const hasPendingCp = Boolean(
                    frame.checkpoint && !solvedCheckpoints[frame.checkpoint.id],
                  );
                  return (
                    <button
                      key={frame.id}
                      type="button"
                      data-testid={`cinema-dot-${fNo}`}
                      aria-label={`${prototype.partLabels.setup[explainLocale]} ${fNo}`}
                      aria-current={isCurrent ? "step" : undefined}
                      onClick={() => goToFrame(fNo)}
                      className={cn(
                        "relative h-2.5 flex-1 rounded-full transition-all",
                        isCurrent
                          ? isRatioArea
                            ? "bg-cyan-600 ring-2 ring-cyan-500/35"
                            : "bg-indigo-600 ring-2 ring-indigo-500/35"
                          : isPast
                            ? isRatioArea
                              ? "bg-cyan-400 hover:bg-cyan-500"
                              : "bg-indigo-400 hover:bg-indigo-500"
                            : locked
                              ? "bg-slate-200/70 opacity-60"
                              : "bg-slate-200 hover:bg-slate-300",
                      )}
                      title={
                        hasPendingCp
                          ? zh
                            ? `第 ${fNo} 幀（含思考停頓）`
                            : `Frame ${fNo} (Checkpoint)`
                          : `${zh ? "第" : "Frame"} ${fNo}`
                      }
                    >
                      {hasPendingCp ? (
                        <span
                          className="absolute -top-0.5 right-0.5 size-1.5 rounded-full bg-amber-400 ring-1 ring-white"
                          aria-hidden="true"
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Segment 2: Solve / Area Propagation */}
            <div
              data-testid="cinema-segment-solve"
              data-unlocked={part2Unlocked ? "true" : "false"}
              className={cn(
                "flex min-w-0 flex-1 items-center gap-1.5 rounded-lg px-2 py-1 ring-1 transition-colors",
                part2Unlocked
                  ? "bg-purple-50/50 ring-purple-200/80"
                  : "bg-slate-50/60 opacity-75 ring-slate-200/60",
              )}
            >
              <span className="hidden shrink-0 items-center gap-1 text-[10.5px] font-bold text-[#6d28d9] md:inline-flex">
                {!part2Unlocked ? <Lock className="size-2.5" aria-hidden="true" /> : null}
                {prototype.partLabels.solve[explainLocale]}
              </span>
              <div className="flex flex-1 items-center gap-1">
                {solveFrames.map(({ frame, frameNo: fNo }) => {
                  const isCurrent = frameNo === fNo;
                  const isPast = frameNo > fNo;
                  const locked = !part2Unlocked;
                  return (
                    <button
                      key={frame.id}
                      type="button"
                      data-testid={`cinema-dot-${fNo}`}
                      aria-label={`${prototype.partLabels.solve[explainLocale]} ${fNo}`}
                      aria-current={isCurrent ? "step" : undefined}
                      onClick={() => goToFrame(fNo)}
                      className={cn(
                        "h-2.5 flex-1 rounded-full transition-all",
                        isCurrent
                          ? "bg-[#7c3aed] ring-2 ring-[#7c3aed]/35"
                          : isPast
                            ? "bg-purple-400 hover:bg-purple-500"
                            : locked
                              ? "cursor-not-allowed bg-slate-200/70"
                              : "bg-purple-200/80 hover:bg-purple-300",
                      )}
                      title={
                        locked
                          ? zh
                            ? "播完上半場並答對思考題後解鎖"
                            : "Complete Part 1 to unlock"
                          : `${zh ? "第" : "Frame"} ${fNo}`
                      }
                    />
                  );
                })}
              </div>
            </div>

            <span
              data-testid="cinema-frame-counter"
              className="shrink-0 font-mono text-[11px] font-semibold text-slate-500"
            >
              {frameNo}/{totalFrames}
            </span>
          </div>

          {/* Right Action Controls */}
          <div className="flex shrink-0 items-center gap-1.5">
            {reachedFinalFrame ? (
              <>
                <button
                  type="button"
                  data-testid="cinema-replay"
                  onClick={() => goToFrame(0)}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-border bg-white px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  title={zh ? "回到原題圖重播" : "Replay from start"}
                >
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{zh ? "重播" : "Replay"}</span>
                </button>
                <button
                  type="button"
                  data-testid="cinema-summary-btn"
                  onClick={() => setSummaryOpen(true)}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-purple-300 bg-purple-50 px-2.5 text-xs font-semibold text-purple-900 hover:bg-purple-100"
                >
                  <FileText className="size-3.5" aria-hidden="true" />
                  {zh ? "步驟總覽" : "Summary"}
                </button>
                {onNextQuestion ? (
                  <button
                    type="button"
                    data-testid="cinema-next-question"
                    onClick={onNextQuestion}
                    className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#111827] px-3 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    {zh ? "下一題" : "Next Q"}
                    <ChevronRight className="size-3.5" aria-hidden="true" />
                  </button>
                ) : null}
              </>
            ) : (
              <button
                type="button"
                data-testid="cinema-next"
                onClick={handleNext}
                className={cn(
                  "inline-flex h-8 items-center gap-1 rounded-lg px-3 text-xs font-semibold text-white shadow-2xs transition-colors",
                  isBlockedOnCheckpoint
                    ? "bg-amber-600 hover:bg-amber-700"
                    : frameNo + 1 >= firstSolveFrameNo
                      ? "bg-[#7c3aed] hover:bg-[#6d28d9]"
                      : "bg-[#111827] hover:bg-slate-800",
                )}
              >
                {frameNo === 0 ? (
                  <>
                    <Play className="size-3 fill-current" aria-hidden="true" />
                    {zh ? "開始推演" : "Start"}
                  </>
                ) : isBlockedOnCheckpoint ? (
                  <>
                    <HelpCircle className="size-3.5" aria-hidden="true" />
                    {zh ? "先答提問" : "Pick option"}
                  </>
                ) : (
                  <>
                    {zh ? "下一步" : "Next"}
                    <ChevronRight className="size-3.5" aria-hidden="true" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {lockNotice ? (
          <p
            data-testid="cinema-lock-notice"
            className="mt-1 text-center text-[11px] font-semibold text-amber-800"
          >
            {lockNotice}
          </p>
        ) : null}
      </section>

      {/* Unlocked Clean Step Summary Modal (Pre-solve Setup + Part 2 Forward Solve!) */}
      {summaryOpen ? (
        <div
          data-testid="cinema-summary-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-[1px]"
          onClick={() => setSummaryOpen(false)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-emerald-600" aria-hidden="true" />
                <h2 className="text-sm font-bold text-slate-900">
                  {zh
                    ? `${questionCode} · 完整解題步驟總覽（答案：${answerLetter}）`
                    : `${questionCode} · Complete Step Summary (Answer: ${answerLetter})`}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSummaryOpen(false)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                aria-label={zh ? "關閉" : "Close"}
              >
                <X className="size-4" />
              </button>
            </div>

            {prototype.setupSummary && prototype.setupSummary.length > 0 ? (
              <div
                data-testid="summary-setup-block"
                className={cn(
                  "mt-3 rounded-lg border px-3 py-2 text-xs",
                  isRatioArea
                    ? "border-cyan-200 bg-cyan-50/70 text-cyan-950"
                    : "border-indigo-200 bg-indigo-50/70 text-indigo-950",
                )}
              >
                <div className="space-y-1">
                  {prototype.setupSummary.map((item, idx) => (
                    <div key={idx} className="flex flex-wrap items-center gap-1.5 leading-snug">
                      <span
                        className={cn(
                          "shrink-0 rounded px-1.5 py-0.5 text-[10.5px] font-bold text-white",
                          isRatioArea ? "bg-cyan-700" : "bg-indigo-700",
                        )}
                      >
                        {zh ? "前置" : "Setup"}
                      </span>
                      {item.badge ? (
                        <span className="rounded bg-white/80 px-1.5 py-0.5 text-[10.5px] font-semibold ring-1 ring-black/10">
                          {studyLangMode === "en" ? item.badge.en : item.badge.zh}
                        </span>
                      ) : null}
                      <span className="text-[13px] font-medium">
                        <CinemaFormulaText text={item.text[explainLocale]} />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <ol className="mt-3 space-y-2 text-sm">
              {solveFrames.map(({ frame }, idx) => {
                const reasonBadge = frame.callout?.theorem
                  ? studyLangMode === "en"
                    ? frame.callout.theorem.en
                    : studyLangMode === "en-q-zh-exp"
                      ? `${frame.callout.theorem.zh} (${frame.callout.theorem.en})`
                      : frame.callout.theorem.zh
                  : frame.callout?.custom
                    ? frame.callout.custom[explainLocale]
                    : null;
                return (
                  <li
                    key={frame.id}
                    className="rounded-lg border border-slate-100 bg-slate-50/70 px-3 py-2"
                  >
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
                      <span className="font-bold text-[#7c3aed]">
                        {zh ? `第 ${idx + 1} 步` : `Step ${idx + 1}`}
                      </span>
                      {reasonBadge ? (
                        <span
                          data-testid={`summary-step-badge-${idx + 1}`}
                          className="rounded bg-purple-100/80 px-1.5 py-0.5 text-[11px] font-semibold text-purple-900"
                        >
                          {reasonBadge}
                        </span>
                      ) : null}
                    </div>
                    {frame.formula ? (
                      <div className="mt-1 text-[14px] text-slate-950">
                        <CinemaFormulaText text={frame.formula[explainLocale]} />
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ol>

            <div className="mt-3 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs leading-5 text-emerald-950">
              <Sparkles className="mt-0.5 size-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
              <p>
                <CinemaFormulaText text={prototype.finalTakeaway[explainLocale]} />
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
