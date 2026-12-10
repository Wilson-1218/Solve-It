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
import {
  LabOnboardingTour,
  SOLVEIT_LAB_ONBOARDING_STORAGE_KEY,
} from "@/components/lab-onboarding-tour";
import { useLocale } from "@/components/locale-provider";
import { RichMathText } from "@/components/rich-math-text";
import type { BankQuestion } from "@/lib/bank/types";
import { buildCinemaCallout } from "@/lib/lab/callout-utils";
import { dedupeDiagramOps } from "@/lib/lab/figure-render.mjs";
import {
  areCheckpointLabelsEquivalent,
  extractMajorPartKey,
  extractTargetSummary,
  formatCinemaFormulaLines,
  formatLockNotice,
  normalizeChoiceText,
  resolveFinalAnswerItems,
  splitStemSegmentsByStatements,
  splitStemSegmentsBySubparts,
  stripLeadingPunctuationSpace,
  type LockNoticeKey,
} from "@/lib/lab/cinema-shell-utils";
import { extractAllowedGivenNumbers } from "@/lib/lab/highlight-sanitize";
import type { QaIssueContext } from "@/lib/lab/qa-store";
import type { CinemaFrame, CinemaStemSegment, LabPrototype } from "@/lib/lab/types";
import { renderCinemaRichMathHtml } from "@/lib/math/rich-math";
import { cn } from "@/lib/utils";

/** Render Cinema KaTeX & prose cleanly without splitting `(SSS)` or breaking CJK geometric phrases. */
function CinemaFormulaText({
  text,
  protectChineseTerms = false,
}: {
  text: string;
  protectChineseTerms?: boolean;
}) {
  const html = renderCinemaRichMathHtml(text, { protectChineseTerms });
  if (!html) return null;
  return (
    <span
      className={cn(protectChineseTerms && "cinema-formula")}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

const dedupeAuxOps = dedupeDiagramOps;

export function GuidedQuestionView({
  prototype,
  question,
  initialPickedChoice = null,
  pickedChoice: controlledPickedChoice,
  onPickChoice,
  embedded = false,
  onNextQuestion,
  disableAutoTour = false,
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
  disableAutoTour?: boolean;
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
  const targetAnchorLabel = useMemo(
    () => extractTargetSummary(prototype, explainLocale),
    [prototype, explainLocale],
  );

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
  const [lockNoticeKey, setLockNoticeKey] = useState<LockNoticeKey | null>(null);
  const lockNotice = lockNoticeKey
    ? formatLockNotice(lockNoticeKey, explainLocale, lastSetupFrameNo)
    : null;
  const isBilingualCheckpoint = studyLangMode === "en-q-zh-exp";
  const [tourOpen, setTourOpen] = useState(false);
  const [tourStepIndex, setTourStepIndex] = useState(0);
  const [localPickedChoice, setLocalPickedChoice] = useState<string | null>(
    () => initialPickedChoice,
  );
  const pickedChoice =
    controlledPickedChoice !== undefined ? controlledPickedChoice : localPickedChoice;

  const lockNoticeTimerRef = useRef<number | null>(null);
  const tourAutoCheckedRef = useRef(false);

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

  const showLockNotice = useCallback((key: LockNoticeKey) => {
    setLockNoticeKey(key);
    if (lockNoticeTimerRef.current) window.clearTimeout(lockNoticeTimerRef.current);
    lockNoticeTimerRef.current = window.setTimeout(() => setLockNoticeKey(null), 2600);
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

  const stemLayout = useMemo(
    () => splitStemSegmentsBySubparts(prototype.stemSegments, stemLocale),
    [prototype.stemSegments, stemLocale],
  );
  const statementLayout = useMemo(
    () => splitStemSegmentsByStatements(prototype.stemSegments, stemLocale),
    [prototype.stemSegments, stemLocale],
  );
  const activeMajorPart = useMemo(
    () => (currentFrame ? extractMajorPartKey(currentFrame.partTag) : null),
    [currentFrame],
  );
  const lastSolveAFrameNo = useMemo(() => {
    let last = 0;
    for (let i = 0; i < frames.length; i += 1) {
      if (frames[i].phase === "solve" && extractMajorPartKey(frames[i].partTag) === "a") {
        last = i + 1;
      }
    }
    return last;
  }, [frames]);
  const showPartACompleted =
    activeMajorPart === "b" &&
    (currentFrame?.phase === "solve" ||
      (lastSolveAFrameNo > 0 && maxReachedFrameNo >= lastSolveAFrameNo));

  const goToFrame = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(totalFrames, target));
      if (clamped > frameNo) {
        if (firstUnsolvedCheckpointFrameNo !== null && clamped > firstUnsolvedCheckpointFrameNo) {
          showLockNotice("checkpoint_first");
          if (frameNo < firstUnsolvedCheckpointFrameNo) {
            setFrameNo(firstUnsolvedCheckpointFrameNo);
            setMaxReachedFrameNo((prev) => Math.max(prev, firstUnsolvedCheckpointFrameNo));
            setCinemaViewMode("step");
            setRevealMarksNonce((n) => n + 1);
          }
          return;
        }
        if (clamped >= firstSolveFrameNo && !part2Unlocked) {
          showLockNotice("setup_complete");
          return;
        }
      }
      setLockNoticeKey(null);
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
      part2Unlocked,
      showLockNotice,
    ],
  );

  const closeTour = useCallback(() => {
    setTourOpen(false);
    try {
      window.localStorage.setItem(SOLVEIT_LAB_ONBOARDING_STORAGE_KEY, "done");
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const startTour = useCallback(() => {
    goToFrame(0);
    setTourStepIndex(0);
    setTourOpen(true);
  }, [goToFrame]);

  useEffect(() => {
    if (embedded) return;
    if (tourAutoCheckedRef.current) return;
    tourAutoCheckedRef.current = true;
    const rafId = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      if (params.get("tour") === "1") {
        setTourStepIndex(0);
        setTourOpen(true);
        return;
      }
      if (disableAutoTour) return;
      if (params.get("qa") === "1") return;
      if (typeof navigator !== "undefined" && navigator.webdriver === true) return;
      try {
        if (window.localStorage.getItem(SOLVEIT_LAB_ONBOARDING_STORAGE_KEY) === "done") return;
      } catch {
        // Ignore storage errors
      }
      if (frameNo === 0) {
        setTourStepIndex(0);
        setTourOpen(true);
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [embedded, frameNo, disableAutoTour]);

  useEffect(() => {
    if (embedded) return;
    function onStartTourEvent() {
      startTour();
    }
    window.addEventListener("solveit:start-lab-tour", onStartTourEvent);
    return () => window.removeEventListener("solveit:start-lab-tour", onStartTourEvent);
  }, [embedded, startTour]);

  const handleNext = useCallback(() => {
    if (frameNo >= totalFrames) return;
    if (isBlockedOnCheckpoint) {
      showLockNotice("pick_option");
      return;
    }
    goToFrame(frameNo + 1);
  }, [frameNo, totalFrames, isBlockedOnCheckpoint, goToFrame, showLockNotice]);

  const handlePrev = useCallback(() => {
    if (frameNo <= 0) return;
    goToFrame(frameNo - 1);
  }, [frameNo, goToFrame]);

  const handleCheckpointPick = useCallback(
    (checkpointId: string, optionId: string, correct: boolean) => {
      setCheckpointSelections((prev) => ({ ...prev, [checkpointId]: optionId }));
      setLockNoticeKey(null);
      if (correct) {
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
      if (tourOpen) return;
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
  }, [handleNext, handlePrev, summaryOpen, tourOpen]);

  // Allowed stem-given numbers (strictly from pure givenHighlights + stem)
  const allowedGivenNumbers = useMemo(
    () =>
      extractAllowedGivenNumbers(prototype.givenHighlights, [
        question.stem,
        question.stemZh,
      ]),
    [prototype.givenHighlights, question.stem, question.stemZh],
  );

  // All base, auxiliary, and stem-preview ops across the entire script (for overlayPts coordinate resolution)
  const allPossibleMarkOps = useMemo(
    () =>
      dedupeAuxOps([
        ...frames.flatMap((f) => [...(f.unlockBaseOps || []), ...(f.unlockAuxOps || [])]),
        ...Object.values(prototype.givenBuildOps || {}).flat(),
      ]),
    [frames, prototype.givenBuildOps],
  );

  // Staged camera crop: if frames define `cropGroup`, zoom compactly up to the last frame of the current group
  const activeCropGroup = frameNo === 0 ? frames[0]?.cropGroup : currentFrame?.cropGroup;
  const groupCropOps = useMemo(() => {
    if (!activeCropGroup) return undefined;
    let lastIdx = -1;
    for (let i = frames.length - 1; i >= 0; i -= 1) {
      if (frames[i].cropGroup === activeCropGroup) {
        lastIdx = i;
        break;
      }
    }
    if (lastIdx < 0) return undefined;
    const opsInGroup = frames
      .slice(0, lastIdx + 1)
      .flatMap((f) => [...(f.unlockBaseOps || []), ...(f.unlockAuxOps || [])]);
    return dedupeAuxOps(opsInGroup);
  }, [activeCropGroup, frames]);

  const rawBaseTemplateOps = useMemo(
    () => (prototype.customBaseOps?.length ? prototype.customBaseOps : question.figure?.ops) || [],
    [prototype.customBaseOps, question.figure?.ops],
  );

  const activeProgressiveBaseOps = useMemo(() => {
    const unlockedSoFar = frames.slice(0, frameNo).flatMap((f) => f.unlockBaseOps || []);
    if (prototype.blankStart && stemHoverId && prototype.givenBuildOps?.[stemHoverId]) {
      return dedupeAuxOps([...unlockedSoFar, ...prototype.givenBuildOps[stemHoverId]]);
    }
    if (prototype.blankStart && cinemaViewMode === "original") {
      return [];
    }
    if (prototype.blankStart && cinemaViewMode === "givens" && frameNo === 0) {
      return dedupeAuxOps(Object.values(prototype.givenBuildOps || {}).flat());
    }
    return dedupeAuxOps(unlockedSoFar);
  }, [frames, frameNo, prototype.blankStart, prototype.givenBuildOps, stemHoverId, cinemaViewMode]);

  const baseTemplateOps = useMemo(
    () => dedupeAuxOps([...rawBaseTemplateOps, ...activeProgressiveBaseOps]),
    [rawBaseTemplateOps, activeProgressiveBaseOps],
  );

  const builtPointIds = useMemo(() => {
    const ids = new Set<string>();
    for (const op of baseTemplateOps) {
      if (
        op &&
        typeof op === "object" &&
        "op" in op &&
        op.op === "addPoint" &&
        "id" in op &&
        typeof op.id === "string"
      ) {
        ids.add(op.id);
      }
    }
    return ids;
  }, [baseTemplateOps]);

  // Pure stem givens ONLY (for [📌 標出已知] — strictly zero aux lines, zero deductions!)
  const pureGivensPersistentItems = useMemo<PersistentOverlayItem[]>(() => {
    const canShowSpec = (spec: {
      polygons?: Array<{ points: string[] }>;
      sectors?: Array<{ centerId: string; from: string; to: string }>;
      segments?: Array<{ a: string; b: string }>;
      angles?: Array<{ vertex: string; arm1: string; arm2: string }>;
      circleArcs?: Array<{ centerId: string; from: string; to: string }>;
      points?: Array<{ id: string }>;
    }) => {
      if (!prototype.blankStart || frameNo === 0) return true;
      for (const p of spec.polygons || []) if (!p.points.every((id) => builtPointIds.has(id))) return false;
      for (const s of spec.sectors || []) {
        if (!builtPointIds.has(s.centerId) || !builtPointIds.has(s.from) || !builtPointIds.has(s.to)) return false;
      }
      for (const s of spec.segments || []) if (!builtPointIds.has(s.a) || !builtPointIds.has(s.b)) return false;
      for (const a of spec.angles || []) {
        if (!builtPointIds.has(a.vertex) || !builtPointIds.has(a.arm1) || !builtPointIds.has(a.arm2)) return false;
      }
      for (const c of spec.circleArcs || []) {
        if (!builtPointIds.has(c.centerId) || !builtPointIds.has(c.from) || !builtPointIds.has(c.to)) return false;
      }
      for (const pt of spec.points || []) if (!builtPointIds.has(pt.id)) return false;
      return true;
    };

    const out: PersistentOverlayItem[] = [];
    for (const [gid, spec] of Object.entries(prototype.givenHighlights)) {
      if (!canShowSpec(spec)) continue;
      out.push({
        id: `given-${gid}`,
        highlightId: spec.id,
        overlay: {
          polygons: spec.polygons,
          sectors: spec.sectors,
          segments: spec.segments,
          angles: spec.angles,
          circleArcs: spec.circleArcs,
          points: spec.points,
        },
      });
    }
    const tgt = prototype.targetHighlight;
    if (canShowSpec(tgt)) {
      out.push({
        id: `given-${tgt.id}`,
        highlightId: tgt.id,
        overlay: {
          polygons: tgt.polygons,
          sectors: tgt.sectors,
          segments: tgt.segments,
          angles: tgt.angles,
          circleArcs: tgt.circleArcs,
          points: tgt.points,
        },
      });
    }
    return out;
  }, [prototype.givenHighlights, prototype.targetHighlight, prototype.blankStart, frameNo, builtPointIds]);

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
    const suppressedSectors = new Set(
      suppressList
        .filter((s): s is Extract<typeof s, { kind: "sector" }> => s.kind === "sector")
        .map((s) => `${s.kindMode || "sector"}:${s.centerId}:${[s.from, s.to].sort().join("-")}`),
    );
    const out: PersistentOverlayItem[] = [];
    for (let i = 0; i < frameNo; i += 1) {
      const f = frames[i];
      if (!f.persistOverlay) continue;
      const overlay =
        suppressedAngles.size > 0 || suppressedPolys.size > 0 || suppressedSectors.size > 0
          ? {
              ...f.persistOverlay,
              angles: f.persistOverlay.angles?.filter(
                (a) => !suppressedAngles.has(`${a.vertex}:${[a.arm1, a.arm2].sort().join("-")}`),
              ),
              polygons: f.persistOverlay.polygons?.filter(
                (p) => !suppressedPolys.has([...p.points].sort().join("-")),
              ),
              sectors: f.persistOverlay.sectors?.filter(
                (sec) =>
                  !suppressedSectors.has(
                    `${sec.kind || "sector"}:${sec.centerId}:${[sec.from, sec.to].sort().join("-")}`,
                  ),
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
  const finalAnswerItems = useMemo(
    () => resolveFinalAnswerItems(prototype, question, explainLocale),
    [prototype, question, explainLocale],
  );
  const answerLetter =
    choices.length > 0 ? (question.answer || "").trim().toUpperCase() : "";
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
        "mx-auto flex w-full max-w-[1400px] flex-col gap-1.5 overflow-hidden",
        embedded ? "h-[min(calc(100dvh-100px),740px)]" : "h-full min-h-0 flex-1",
      )}
    >
      {/* ── BAND 1 (~110-116px): Compact Stem Bar + 4 Horizontal MC Choices ── */}
      <section
        data-testid="cinema-top-bar"
        className="shrink-0 rounded-xl border border-border/80 bg-white px-3 py-1.5 shadow-2xs"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] leading-tight text-muted-foreground">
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

            {(() => {
              const renderStemSegments = (
                segments: CinemaStemSegment[],
                suppressTargetStyle = false,
              ) =>
                segments.map((seg, idx) => {
                  const hoverKey = seg.isTarget ? "__target__" : seg.givenId;
                  const prevSeg = idx > 0 ? segments[idx - 1] : null;
                  const prevHighlighted = Boolean(prevSeg?.isTarget || prevSeg?.givenId);
                  const nextSeg = idx + 1 < segments.length ? segments[idx + 1] : null;
                  const nextTextRaw = nextSeg ? nextSeg.text[stemLocale] : "";
                  const nextStartsPunct = /^\s*[,.;:?!，。；：？！）)]/.test(nextTextRaw);

                  let text = seg.text[stemLocale];
                  if (!hoverKey && prevHighlighted) {
                    text = stripLeadingPunctuationSpace(text);
                  }
                  if (!hoverKey) {
                    if (!/\$|\\\(|\\\[/.test(text)) {
                      return <Fragment key={idx}>{text}</Fragment>;
                    }
                    return <CinemaFormulaText key={idx} text={text} />;
                  }

                  const active = stemHoverId === hoverKey;
                  const showTargetHighlight = Boolean(seg.isTarget && !suppressTargetStyle);
                  if (seg.isTarget && suppressTargetStyle) {
                    return (
                      <span key={idx} className="font-medium text-slate-600">
                        <CinemaFormulaText text={text} />
                      </span>
                    );
                  }

                  return (
                    <span
                      key={idx}
                      tabIndex={0}
                      data-stem-given={hoverKey}
                      data-punct-flush={nextStartsPunct ? "true" : undefined}
                      onMouseEnter={() => setStemHoverId(hoverKey)}
                      onMouseLeave={() => setStemHoverId(null)}
                      onFocus={() => setStemHoverId(hoverKey)}
                      onBlur={() => setStemHoverId(null)}
                      className={cn(
                        "cursor-pointer rounded py-[1px] transition-colors [box-decoration-break:clone]",
                        nextStartsPunct ? "pl-[2px] pr-0" : "px-[2px]",
                        showTargetHighlight
                          ? active
                            ? cn(
                                "bg-[#ffe4e6] font-semibold text-[#be123c] underline decoration-[#e11d48] decoration-wavy underline-offset-3",
                                text.length <= 36 && "sm:whitespace-nowrap",
                              )
                            : cn(
                                "bg-[#fff1f2] font-semibold text-[#be123c] underline decoration-[#e11d48]/60 decoration-wavy underline-offset-3 hover:bg-[#ffe4e6]",
                                text.length <= 36 && "sm:whitespace-nowrap",
                              )
                          : active
                            ? "bg-blue-100 text-blue-950"
                            : "bg-blue-50/85 underline decoration-blue-400/50 decoration-dotted underline-offset-3 hover:bg-blue-100/90",
                      )}
                    >
                      <CinemaFormulaText text={text} />
                    </span>
                  );
                });

              if (stemLayout.parts.length >= 2) {
                const bothPartsShort =
                  stemLayout.parts.length === 2 &&
                  stemLayout.parts.every(
                    (p) => p.segments.map((s) => s.text[stemLocale]).join("").length <= 38,
                  );
                return (
                  <div data-tour="question-stem" className="mt-0.5 space-y-0.5">
                    <p
                      data-testid="cinema-stem"
                      className="text-[12.5px] leading-[1.38] text-slate-900 sm:text-[13px]"
                    >
                      {renderStemSegments(stemLayout.introSegments, false)}
                    </p>
                    <div
                      data-testid="cinema-p1-subparts"
                      className={cn(
                        bothPartsShort
                          ? "grid grid-cols-1 gap-x-4 gap-y-0.5 sm:grid-cols-2"
                          : "flex flex-col gap-0.5",
                      )}
                    >
                      {stemLayout.parts.map((part) => {
                        const isDimmed =
                          activeMajorPart !== null && activeMajorPart !== part.partKey;
                        const isDoneA = part.partKey === "a" && showPartACompleted;
                        return (
                          <div
                            key={part.partKey}
                            data-testid={`p1-subpart-${part.partKey}`}
                            data-part-active={
                              activeMajorPart === null || activeMajorPart === part.partKey
                                ? "true"
                                : "false"
                            }
                            className={cn(
                              "flex items-baseline gap-1.5 text-[12.5px] leading-[1.36] transition-opacity sm:text-[13px]",
                              isDimmed
                                ? isDoneA
                                  ? "opacity-60"
                                  : "opacity-45"
                                : "text-slate-900",
                            )}
                          >
                            <span
                              className={cn(
                                "inline-flex shrink-0 items-center gap-0.5 font-bold",
                                isDoneA
                                  ? "text-emerald-700"
                                  : activeMajorPart === part.partKey
                                    ? "text-slate-950"
                                    : "text-slate-800",
                              )}
                            >
                              <span>{part.label}</span>
                              {isDoneA ? (
                                <CheckCircle2
                                  data-testid="p1-part-a-done-check"
                                  className="size-3.5 text-emerald-600"
                                  aria-hidden="true"
                                />
                              ) : null}
                            </span>
                            <span className="min-w-0 flex-1">
                              {renderStemSegments(part.segments, isDimmed)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              if (statementLayout.statements.length >= 2) {
                return (
                  <div data-tour="question-stem" className="mt-0.5 space-y-0.5">
                    <p
                      data-testid="cinema-stem"
                      className="text-[12.5px] leading-[1.35] text-slate-900 sm:text-[13px]"
                    >
                      {renderStemSegments(statementLayout.introSegments, false)}
                    </p>
                    <ul
                      data-testid="cinema-stem-statements"
                      className="flex flex-col gap-0.5"
                    >
                      {statementLayout.statements.map((stmt) => (
                        <li
                          key={stmt.numeral}
                          data-testid={`stem-statement-${stmt.numeral}`}
                          className="flex items-baseline gap-1 text-[12.5px] leading-[1.3] text-slate-900 sm:text-[13px]"
                        >
                          <span className="w-6 shrink-0 font-bold text-slate-950">
                            {stmt.label}
                          </span>
                          <span className="min-w-0 flex-1">
                            {renderStemSegments(stmt.segments, false)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }

              return (
                <p
                  data-testid="cinema-stem"
                  data-tour="question-stem"
                  className="mt-0.5 text-[13px] leading-[1.48] text-slate-900 sm:text-[13.5px]"
                >
                  {renderStemSegments(prototype.stemSegments, false)}
                </p>
              );
            })()}
          </div>
        </div>

        {choices.length > 0 ? (
          <div className="mt-1 flex flex-wrap items-center gap-2">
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
                        "flex w-full items-center justify-between gap-1.5 rounded-lg border px-2.5 py-0.5 text-left text-xs font-medium transition-all sm:py-1 sm:text-[13px]",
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
                  "shrink-0 rounded-lg border px-2.5 py-0.5 text-[11.5px] font-semibold sm:py-1",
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
                className="shrink-0 rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-[11.5px] font-semibold text-emerald-900 sm:py-1"
              >
                {zh ? `✓ 正確答案：${answerLetter}` : `✓ Answer: ${answerLetter}`}
              </div>
            ) : null}
          </div>
        ) : null}
      </section>

      {/* ── BAND 2 (~500px): [Left Slim Rail + Oversized Center Stage] + [Right Single-Step Spotlight Panel] ─ */}
      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden md:flex-row">
        <section
          data-testid="cinema-figure-stage"
          className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden"
        >
          <LabFigureCanvas
            key={prototype.id}
            templateOps={baseTemplateOps}
            allPossibleMarkOps={allPossibleMarkOps}
            cropOps={groupCropOps}
            activeMarkOps={activeMarkOps}
            persistentItems={persistentItems}
            directMarkCount={persistentItems.length}
            auxLineCount={auxSegmentCount}
            activeHighlight={activeHighlight}
            stage={canvasStage}
            allowedGivenNumbers={allowedGivenNumbers}
            isPinned={false}
            onClearPin={() => {}}
            locale={explainLocale}
            labelLocale={explainLocale}
            cinemaMode
            cinemaViewMode={cinemaViewMode}
            onCinemaViewModeChange={setCinemaViewMode}
            vertexLabelOffsets={prototype.vertexLabelOffsets}
            hasStepLayer={frameNo > 0}
            givenMarkCount={pureGivensPersistentItems.length}
            defaultShowMarks={stressOnMount}
            revealMarksNonce={revealMarksNonce}
            targetAnchor={prototype.targetHighlight}
            showTargetAnchor={frameNo > 0 && frameNo < totalFrames}
            blankPlaceholder={Boolean(prototype.blankStart)}
            qaMode={qaMode}
            qaOffsets={qaOffsets}
            onQaOffsetCommit={onQaOffsetCommit}
            onQaQuickFlag={qaMode && onOpenQaLogger ? handleQaQuickFlag : undefined}
          />
        </section>

        {/* Right Single-Step Spotlight Panel (~328px-336px; strictly current 1 frame ONLY!) */}
        {(() => {
          const compactAside = Boolean(
            (isBilingualCheckpoint && activeCheckpoint) ||
              statementLayout.statements.length >= 2,
          );
          return (
            <aside
              data-testid="cinema-spotlight-panel"
              className={cn(
                "flex min-h-0 w-full shrink-0 flex-col justify-between overflow-y-auto rounded-xl border border-slate-200/90 bg-white shadow-2xs md:w-[328px] lg:w-[336px]",
                compactAside ? "gap-1.5 p-2.5" : "gap-2 p-3",
              )}
            >
              <div className={compactAside ? "space-y-1.5" : "space-y-2"}>
                {/* 1. Stage Status Header + Anti-spoiler Sub-hint */}
                <div
                  className={cn(
                    "border-b border-slate-100",
                    compactAside ? "space-y-0.5 pb-1" : "space-y-1 pb-1.5",
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        data-testid="lab-stage-pill"
                        data-stage-tone={cinemaStageBadge.tone}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11.5px] font-bold tracking-wide",
                          cinemaStageBadge.tone === "setup-backwards"
                            ? "border-amber-300/90 bg-amber-50 text-amber-800"
                            : cinemaStageBadge.tone === "setup-ratio"
                              ? "border-cyan-300/90 bg-cyan-50 text-cyan-800"
                              : cinemaStageBadge.tone === "solve"
                                ? "border-purple-300/90 bg-purple-50 text-purple-800"
                                : "border-slate-200 bg-slate-50 text-slate-700",
                        )}
                      >
                        <span
                          className={cn(
                            "size-2 rounded-full",
                            cinemaStageBadge.tone === "setup-backwards"
                              ? "bg-amber-500"
                              : cinemaStageBadge.tone === "setup-ratio"
                                ? "bg-cyan-500"
                                : cinemaStageBadge.tone === "solve"
                                  ? "bg-purple-600"
                                  : "bg-slate-400",
                          )}
                        />
                        <span>{cinemaStageBadge.label}</span>
                      </span>

                      {currentFrame ? (
                        <span
                          className={cn(
                            "rounded px-1.5 py-0.5 text-[10.5px] font-bold text-white",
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
                      ) : null}

                      {currentFrame?.partTag ? (
                        <span
                          data-testid="lab-part-tag"
                          className="rounded bg-slate-800 px-1.5 py-0.5 text-[10.5px] font-bold text-white"
                        >
                          {currentFrame.partTag}
                        </span>
                      ) : null}
                    </div>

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

                  {canvasStage !== "solve" && !(isBilingualCheckpoint && activeCheckpoint) ? (
                    <p className="text-[11px] leading-snug text-slate-500">
                      {canvasStage === "ratio-scale"
                        ? zh
                          ? "① 只構建邊長比例尺，不顯示面積結果"
                          : "① Edge scale only — areas hidden until ②"
                        : zh
                          ? "上半場只做思路佈局，下半場才顯示計算結果"
                          : "Plan first — computed values appear in Part 2"}
                    </p>
                  ) : null}
                </div>

                {targetAnchorLabel ? (
                  <div
                    data-testid="cinema-target-bar"
                    className={cn(
                      "flex items-center gap-1.5 rounded-lg border border-rose-200/80 bg-rose-50/75 px-2.5 text-rose-900",
                      compactAside
                        ? "py-0.5 text-[11px] leading-tight"
                        : "py-1 text-[11.5px] leading-tight",
                    )}
                  >
                    <span aria-hidden="true" className="shrink-0 text-[11px]">
                      🎯
                    </span>
                    <span className="shrink-0 font-bold text-rose-700">
                      {explainLocale === "zh-HK" ? "目標：" : "Target:"}
                    </span>
                    <span className="min-w-0 truncate font-semibold text-rose-950">
                      <CinemaFormulaText text={targetAnchorLabel} />
                    </span>
                  </div>
                ) : null}

                {/* 2. Reason / Theorem Plaque */}
                {activeCallout && activeCallout.lines.length > 0 ? (
                  <div
                    data-testid="lab-theorem-plaque"
                    className={cn(
                      "rounded-xl border border-l-[4px] shadow-2xs",
                      compactAside ? "px-2.5 py-1.5" : "px-3 py-2",
                      activeCallout.tone === "target"
                        ? "border-rose-200/90 border-l-[#e11d48] bg-[#fff1f2]/90"
                        : activeCallout.tone === "auxiliary"
                          ? "border-emerald-200/90 border-l-[#059669] bg-[#ecfdf5]/90"
                          : activeCallout.tone === "derived"
                            ? "border-purple-200/90 border-l-[#7c3aed] bg-[#f5f3ff]/90"
                            : "border-blue-200/90 border-l-[#2563eb] bg-[#eff6ff]/90",
                    )}
                  >
                    <p className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                      {zh ? "本步依據" : "Reason"}
                    </p>
                    <p
                      data-testid="lab-callout-zh"
                      className={cn(
                        "font-bold leading-snug",
                        isBilingualCheckpoint && activeCheckpoint ? "text-[13.5px]" : "mt-0.5 text-[15px]",
                    activeCallout.tone === "target"
                      ? "text-[#be123c]"
                      : activeCallout.tone === "auxiliary"
                        ? "text-[#047857]"
                        : activeCallout.tone === "derived"
                          ? "text-[#6d28d9]"
                          : "text-[#1d4ed8]",
                  )}
                >
                  {activeCallout.lines.join(" / ")}
                </p>
                {activeCallout.subline ? (
                  <p
                    data-testid="lab-callout-en-sub"
                    className={cn(
                      "mt-0.5 font-mono leading-snug font-semibold opacity-80",
                      isBilingualCheckpoint && activeCheckpoint ? "text-[11px]" : "text-[12px]",
                      activeCallout.tone === "target"
                        ? "text-[#be123c]"
                        : activeCallout.tone === "auxiliary"
                          ? "text-[#047857]"
                          : activeCallout.tone === "derived"
                            ? "text-[#6d28d9]"
                            : "text-[#1d4ed8]",
                    )}
                  >
                    {activeCallout.subline}
                  </p>
                ) : null}
              </div>
            ) : null}

            {/* 3. Single-Frame Narrative, KaTeX Formula & Checkpoint */}
            <div data-testid="cinema-subtitle-area" className={compactAside ? "space-y-1.5" : "space-y-2.5"}>
              {frameNo === 0 ? (
                <div className="space-y-2 rounded-xl border border-slate-200/80 bg-slate-50/60 p-3">
                  <div className="flex items-center gap-2">
                    <span className="shrink-0 rounded bg-slate-900 px-1.5 py-0.5 text-[10.5px] font-bold text-white">
                      {prototype.blankStart
                        ? zh
                          ? "無圖起手"
                          : "Blank Start"
                        : zh
                          ? "原題圖"
                          : "Original"}
                    </span>
                    <p className="text-[13.5px] font-bold text-slate-900">
                      {prototype.blankStart
                        ? zh
                          ? "從空白畫布讀題起圖"
                          : "Build the Figure from Scratch"
                        : zh
                          ? "先觀察原題圖形"
                          : "Inspect the Original Figure"}
                    </p>
                  </div>
                  <p className="text-[12.5px] leading-relaxed text-slate-700">
                    {prototype.blankStart
                      ? zh
                        ? "滑鼠移過上方藍色條件可先預覽個別圖形；亦可按左側「試畫」自己畫草圖，再點下方「開始推演」逐句畫出並解釋為何這樣畫！"
                        : "Hover highlighted clues above to preview each shape, or click Draw on the left rail to sketch first, then click Start to build sentence by sentence!"
                      : zh
                        ? "滑鼠移過上方藍色螢光條件可對照圖上已知；亦可點左側「已知」或「試畫」先在圖上畫線嘗試，準備好按下方「開始推演」！"
                        : "Hover highlighted givens above to locate them on the figure, or use Givens / Draw on the left rail to explore before clicking Start!"}
                  </p>
                  <p className="border-t border-slate-200/70 pt-2 text-[11.5px] leading-relaxed text-slate-500">
                    {prototype.blankStart
                      ? zh
                        ? "上半場先緊湊放大並逐句建圖（零劇透），進入 (b) 再按新條件疊圖展開 · 鍵盤 ← / →"
                        : "Part 1 zooms compactly & builds sentence by sentence (spoiler-free); Part (b) expands as new clues arrive · Keys: ← / →"
                      : isRatioArea
                        ? zh
                          ? "上半場只建立邊長比例尺（零劇透），下半場逐幀面積傳遞 · 支援鍵盤 ← / →"
                          : "Part 1 builds the edge ratio scale (zero spoilers), Part 2 propagates areas · Keys: ← / →"
                        : zh
                          ? "上半場只做思路佈局（零劇透），下半場逐幀順推計算 · 支援鍵盤 ← / →"
                          : "Part 1 plans backwards (zero spoilers), Part 2 solves forward · Keys: ← / →"}
                  </p>
                </div>
              ) : currentFrame && activeCheckpoint ? (
                (() => {
                  const cpSolved = Boolean(solvedCheckpoints[activeCheckpoint.id]);
                  const pickedOptId = checkpointSelections[activeCheckpoint.id];
                  const pickedOpt =
                    activeCheckpoint.options.find((o) => o.id === pickedOptId) || null;
                  const correctOpt =
                    activeCheckpoint.options.find((o) => o.correct) || null;
                  return (
                    <div
                      data-testid={cpSolved ? "cinema-checkpoint-solved" : "cinema-checkpoint"}
                      className={isBilingualCheckpoint ? "space-y-1.5" : "space-y-2.5"}
                    >
                      {/* Premise subtitle ALWAYS retained above checkpoint */}
                      <p
                        data-testid="cinema-subtitle-text"
                        className={cn(
                          "font-medium text-slate-800",
                          isBilingualCheckpoint
                            ? "text-[12px] leading-snug"
                            : "text-[13px] leading-relaxed",
                        )}
                      >
                        <CinemaFormulaText text={currentFrame.subtitle[explainLocale]} />
                      </p>

                      {cpSolved && correctOpt ? (
                        <div
                          data-testid="checkpoint-solved-banner"
                          className="space-y-1 rounded-xl border border-emerald-200 bg-emerald-50/90 px-2.5 py-2 text-[12px] leading-snug text-emerald-950"
                        >
                          <div className="flex flex-wrap items-baseline gap-1.5 font-bold text-emerald-700">
                            <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 self-center" aria-hidden="true" />
                            <span>{zh ? "正確" : "Confirmed"}</span>
                            <span className="font-semibold text-emerald-950">
                              <CinemaFormulaText
                                text={
                                  isBilingualCheckpoint
                                    ? correctOpt.label["zh-HK"]
                                    : correctOpt.label[explainLocale]
                                }
                              />
                            </span>
                            {isBilingualCheckpoint &&
                            !areCheckpointLabelsEquivalent(
                              correctOpt.label["zh-HK"],
                              correctOpt.label.en,
                            ) ? (
                              <span
                                data-testid="checkpoint-solved-en"
                                className="text-[11px] font-medium text-emerald-800/80"
                              >
                                (<CinemaFormulaText text={correctOpt.label.en} />)
                              </span>
                            ) : null}
                          </div>
                          <p className="text-emerald-900">
                            <CinemaFormulaText
                              text={
                                isBilingualCheckpoint
                                  ? correctOpt.hint["zh-HK"]
                                  : correctOpt.hint[explainLocale]
                              }
                            />
                          </p>
                          {isBilingualCheckpoint &&
                          !areCheckpointLabelsEquivalent(
                            correctOpt.hint["zh-HK"],
                            correctOpt.hint.en,
                          ) ? (
                            <p
                              data-testid="checkpoint-solved-hint-en"
                              className="text-[11px] leading-snug text-emerald-800/80"
                            >
                              <CinemaFormulaText text={correctOpt.hint.en} />
                            </p>
                          ) : null}
                        </div>
                      ) : (
                        <div
                          className={cn(
                            "rounded-xl border border-amber-200/80 bg-amber-50/50",
                            isBilingualCheckpoint ? "space-y-1 p-1.5" : "space-y-2 p-2.5",
                          )}
                        >
                          <div className="space-y-0.5">
                            <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-1.5 py-0 text-[10px] font-bold text-amber-900">
                              <HelpCircle className="size-2.5" aria-hidden="true" />
                              {zh ? "關鍵思考" : "Checkpoint"}
                            </span>
                            <p
                              className={cn(
                                "font-semibold text-slate-900",
                                isBilingualCheckpoint
                                  ? "text-[12px] leading-tight"
                                  : "text-[12.5px] leading-snug",
                              )}
                            >
                              <CinemaFormulaText
                                text={
                                  isBilingualCheckpoint
                                    ? activeCheckpoint.prompt["zh-HK"]
                                    : activeCheckpoint.prompt[explainLocale]
                                }
                              />
                            </p>
                            {isBilingualCheckpoint &&
                            !areCheckpointLabelsEquivalent(
                              activeCheckpoint.prompt["zh-HK"],
                              activeCheckpoint.prompt.en,
                            ) ? (
                              <p
                                data-testid="checkpoint-prompt-en"
                                className="text-[10.5px] leading-tight text-slate-500"
                              >
                                <CinemaFormulaText text={activeCheckpoint.prompt.en} />
                              </p>
                            ) : null}
                          </div>

                          {lockNotice ? (
                            <p
                              data-testid="cinema-lock-notice"
                              className="rounded-lg border border-amber-300 bg-amber-100/90 px-2 py-0.5 text-[10.5px] leading-tight font-semibold text-amber-950"
                            >
                              {lockNotice}
                            </p>
                          ) : null}

                          <div className={cn("flex flex-col", isBilingualCheckpoint ? "gap-1" : "gap-1.5")}>
                            {activeCheckpoint.options.map((opt) => {
                              const isWrongPicked =
                                pickedOptId === opt.id && !opt.correct;
                              const showOptEn =
                                isBilingualCheckpoint &&
                                !areCheckpointLabelsEquivalent(
                                  opt.label["zh-HK"],
                                  opt.label.en,
                                );
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  data-testid={`checkpoint-opt-${opt.id}`}
                                  onClick={() =>
                                    handleCheckpointPick(
                                      activeCheckpoint.id,
                                      opt.id,
                                      opt.correct,
                                    )
                                  }
                                  className={cn(
                                    "w-full rounded-lg border text-left font-semibold transition-all",
                                    isBilingualCheckpoint
                                      ? "px-2 py-0.5 text-[12px]"
                                      : "px-2.5 py-1.5 text-[12.5px]",
                                    isWrongPicked
                                      ? "border-rose-400 bg-rose-50 text-rose-800"
                                      : "border-indigo-200 bg-white text-indigo-950 hover:border-indigo-500 hover:bg-indigo-50/80",
                                  )}
                                >
                                  <span className="block leading-tight">
                                    <CinemaFormulaText
                                      text={
                                        isBilingualCheckpoint
                                          ? opt.label["zh-HK"]
                                          : opt.label[explainLocale]
                                      }
                                    />
                                  </span>
                                  {showOptEn ? (
                                    <span
                                      data-testid={`checkpoint-opt-en-${opt.id}`}
                                      className={cn(
                                        "block text-[10.5px] leading-tight font-normal",
                                        isWrongPicked ? "text-rose-600/90" : "text-slate-500",
                                      )}
                                    >
                                      <CinemaFormulaText text={opt.label.en} />
                                    </span>
                                  ) : null}
                                </button>
                              );
                            })}
                          </div>

                          {pickedOpt && !pickedOpt.correct ? (
                            <div
                              data-testid="checkpoint-feedback"
                              className={cn(
                                "space-y-0.5 rounded-lg border border-rose-200 bg-rose-50 font-semibold text-rose-800",
                                isBilingualCheckpoint
                                  ? "px-2 py-1 text-[11px] leading-tight"
                                  : "px-2.5 py-1.5 text-[12px] leading-snug",
                              )}
                            >
                              <p>
                                <CinemaFormulaText
                                  text={
                                    isBilingualCheckpoint
                                      ? pickedOpt.hint["zh-HK"]
                                      : pickedOpt.hint[explainLocale]
                                  }
                                />
                              </p>
                              {isBilingualCheckpoint &&
                              !areCheckpointLabelsEquivalent(
                                pickedOpt.hint["zh-HK"],
                                pickedOpt.hint.en,
                              ) ? (
                                <p
                                  data-testid="checkpoint-feedback-en"
                                  className="text-[10.5px] leading-tight font-normal text-rose-600/90"
                                >
                                  <CinemaFormulaText text={pickedOpt.hint.en} />
                                </p>
                              ) : null}
                            </div>
                          ) : null}
                        </div>
                      )}
                    </div>
                  );
                })()
              ) : currentFrame ? (
                <div className="space-y-2.5">
                  <p
                    data-testid="cinema-subtitle-text"
                    className="text-[13px] leading-relaxed font-medium text-slate-800 sm:text-[13.5px]"
                  >
                    <CinemaFormulaText text={currentFrame.subtitle[explainLocale]} />
                  </p>

                  {currentFrame.visualRatioAlign ? (
                    <div
                      data-testid="cinema-ratio-align"
                      className="flex flex-col gap-1.5 text-[13px] text-slate-900"
                    >
                      {currentFrame.visualRatioAlign.map((row, idx) => (
                        <div
                          key={idx}
                          className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1.5 ring-1 ring-slate-200/80"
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
                        </div>
                      ))}
                    </div>
                  ) : currentFrame.formula ? (
                    <div
                      data-testid="cinema-formula-line"
                      className={cn(
                        "space-y-1.5 overflow-x-hidden rounded-lg border border-slate-200/90 bg-slate-50/90 px-3.5 text-[15px] leading-relaxed text-slate-950",
                        activeCheckpoint || (reachedFinalFrame && choices.length === 0)
                          ? "py-1.5"
                          : "py-2",
                      )}
                    >
                      {formatCinemaFormulaLines(currentFrame.formula[explainLocale], {
                        alignEquals: true,
                      }).map((line, idx) => (
                        <div key={idx} className="leading-snug">
                          <CinemaFormulaText text={line} protectChineseTerms />
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>

          {/* 4. Right Panel Bottom Action / Paper 1 Final Answer / Lock Notice */}
          {(lockNotice && (!activeCheckpoint || solvedCheckpoints[activeCheckpoint.id])) || reachedFinalFrame ? (
            <div className="shrink-0 space-y-1.5 border-t border-slate-100 pt-2">
              {lockNotice && (!activeCheckpoint || solvedCheckpoints[activeCheckpoint.id]) ? (
                <p
                  data-testid="cinema-lock-notice"
                  className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11.5px] leading-snug font-semibold text-amber-900"
                >
                  {lockNotice}
                </p>
              ) : null}
              {reachedFinalFrame && choices.length === 0 && finalAnswerItems.length > 0 ? (
                <div
                  data-testid="cinema-p1-answer-card"
                  className="rounded-lg border border-emerald-300 bg-emerald-50/90 px-2.5 py-2 text-[12px] leading-snug text-emerald-950"
                >
                  <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                    <CheckCircle2 className="size-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                    <span>{explainLocale === "zh-HK" ? "最終答案" : "Final Answer"}</span>
                  </div>
                  <div className="mt-1 space-y-1">
                    {finalAnswerItems.map((item, idx) => (
                      <div key={idx} className="flex items-baseline gap-1.5 font-semibold">
                        {item.part ? (
                          <span className="shrink-0 rounded bg-emerald-700 px-1 py-0.2 text-[10.5px] font-bold text-white">
                            {item.part}
                          </span>
                        ) : null}
                        <span className="min-w-0 text-emerald-950">
                          <CinemaFormulaText text={item.text} protectChineseTerms />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
              {reachedFinalFrame ? (
                <button
                  type="button"
                  data-testid="cinema-summary-btn"
                  onClick={() => setSummaryOpen(true)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-purple-300 bg-purple-50 px-3 py-2 text-xs font-bold text-purple-900 transition-colors hover:bg-purple-100"
                >
                  <FileText className="size-3.5" aria-hidden="true" />
                  {zh ? "步驟總覽" : "Step Summary"}
                </button>
              ) : null}
            </div>
          ) : null}
            </aside>
          );
        })()}
      </div>

      {/* ── BAND 3 (~46px): Bottom Thin 2-Segment Cinema Playback Bar ─────── */}
      <section
        data-testid="cinema-bottom-console"
        className="shrink-0 rounded-xl border border-slate-200/90 bg-white px-3 py-1.5 shadow-2xs"
      >
        <div
          data-testid="cinema-playback-bar"
          className="flex items-center gap-2.5"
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

            <div
              data-tour="stage-progress"
              className="flex min-w-0 flex-1 items-center gap-2"
            >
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
                data-tour="next-step"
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
                  {answerLetter
                    ? zh
                      ? `${questionCode} · 完整解題步驟總覽（答案：${answerLetter}）`
                      : `${questionCode} · Complete Step Summary (Answer: ${answerLetter})`
                    : zh
                      ? `${questionCode} · 完整解題步驟總覽`
                      : `${questionCode} · Complete Step Summary`}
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

            {choices.length === 0 && finalAnswerItems.length > 0 ? (
              <div
                data-testid="summary-p1-answers"
                className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50/80 px-3 py-2 text-xs text-emerald-950"
              >
                <p className="font-bold text-emerald-800">
                  {explainLocale === "zh-HK" ? "最終答案" : "Final Answer"}
                </p>
                <div className="mt-1 space-y-1">
                  {finalAnswerItems.map((item, idx) => (
                    <div key={idx} className="flex items-baseline gap-1.5 text-[13px] font-semibold">
                      {item.part ? (
                        <span className="shrink-0 rounded bg-emerald-700 px-1.5 py-0.2 text-[10.5px] font-bold text-white">
                          {item.part}
                        </span>
                      ) : null}
                      <span>
                        <CinemaFormulaText text={item.text} />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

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
                      <div className="mt-1 space-y-1 text-[14.5px] text-slate-950">
                        {formatCinemaFormulaLines(frame.formula[explainLocale], {
                          alignEquals: true,
                        }).map((line, lIdx) => (
                          <div key={lIdx} className="leading-snug">
                            <CinemaFormulaText text={line} protectChineseTerms />
                          </div>
                        ))}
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

      <LabOnboardingTour
        open={tourOpen}
        stepIndex={tourStepIndex}
        stage1Title={prototype.partLabels.setup[explainLocale]}
        stage2Title={prototype.partLabels.solve[explainLocale]}
        explainLocale={explainLocale}
        onNext={() => setTourStepIndex((s) => Math.min(3, s + 1))}
        onPrev={() => setTourStepIndex((s) => Math.max(0, s - 1))}
        onClose={closeTour}
      />
    </div>
  );
}
