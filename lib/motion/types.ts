import type { LabPoint2D } from "@/lib/lab/figure-render.mjs";

export type MotionTone =
  | "given"      // Sky blue (#38bdf8) - question givens
  | "target"     // Coral rose (#fb7185) - target to find
  | "aux"        // Emerald (#34d399) - auxiliary construction
  | "bridge"     // Amber (#fbbf24) - bridge / intermediate reasoning
  | "derived";   // Violet (#c084fc) - computed / proved result

export type MotionCameraSpec = {
  /** Point IDs to frame during this clip; omits to fit full diagram */
  points?: string[];
  /** Extra SVG unit padding around focus bounding box */
  pad?: number;
  /** Semantic camera badge shown on stage */
  label?: string;
};

export type MotionActionBase = {
  id: string;
  /** Clip-local start time (seconds) */
  start: number;
  /** Clip-local end time (seconds) */
  end: number;
  tone: MotionTone;
  /** Remain dimly or brightly visible for remainder of this clip after `end` */
  linger?: boolean;
  /** Optional clip-local time to hide this action after it finishes drawing (allows fast start->end draw-in followed by clean hold) */
  hideAt?: number;
};

export type DrawSegmentAction = MotionActionBase & {
  kind: "draw-segment";
  a: string;
  b: string;
  style?: "solid" | "dashed";
  strokeWidth?: number;
  /** Hide the segment stroke and render only its ratio/length pill tag */
  strokeHidden?: boolean;
  parallelCount?: 1 | 2;
  /** Draw equal-length hash tick mark(s) at segment midpoint */
  tickCount?: 1 | 2;
  /** Optional pure-math segment ratio/length label (e.g. "2", "3", "6k", "15k", "25k"); rendered frameless bold-italic with endpoint dots */
  label?: string;
  labelOffset?: [number, number];
  /** Draw glowing endpoint dots at segment ends a and b when label is present (default true) */
  endpointDots?: boolean;
  /** Render as an offset parallel dimension span line (`|← label →|`) lifted perpendicular to segment by `spanLift` px (ideal for whole-segment sums like `BD = 2 + 3 = 5`) */
  spanLift?: number;
  /** Show glowing pen dot at tip while drawing */
  penTip?: boolean;
};

export type ArcGlowAction = MotionActionBase & {
  kind: "arc-glow";
  centerId: string;
  from: string;
  to: string;
  via?: string;
  strokeWidth?: number;
  /** Optional pure-math arc label (e.g. "180°", "2x", "3"); never Chinese */
  label?: string;
  labelOffset?: [number, number];
};

export type PolyFillAction = MotionActionBase & {
  kind: "poly-fill";
  points: string[];
  opacity?: number;
  strokeOutline?: boolean;
  /** Render polygon outline as dashed (e.g. parent triangle outline in "大拆小") */
  dashedOutline?: boolean;
  /** Hide solid fill and render only outline and/or label */
  fillHidden?: boolean;
  /** Render subtle diagonal hatch pattern (for persistent target-area indicator) */
  hatch?: boolean;
  /** Optional pure-math area label (e.g. "225 cm²", "△BCD = 375 cm²", "?"); never Chinese */
  label?: string;
  labelOffset?: [number, number];
  /** Render crisp dark pill box around label */
  labelBox?: boolean;
  /** Draw a thin leader line from polygon centroid to offset off-figure label */
  leader?: boolean;
};

export type MotionAnchor =
  | { kind: "point"; id: string; offset?: [number, number] }
  | { kind: "segment"; a: string; b: string; offset?: [number, number] }
  | { kind: "polygon"; points: string[]; offset?: [number, number] };

export type TransferArrowAction = MotionActionBase & {
  kind: "transfer-arrow";
  from: MotionAnchor;
  to: MotionAnchor;
  /** Dashed for ratio comparison (e.g. 5 : 2), solid for area/value propagation (e.g. × 5/3) */
  style?: "solid" | "dashed";
  /** Perpendicular curve bow in SVG units (+ or -) */
  curveLift?: number;
  /** Render crisp anchor dot at arrow start */
  startDot?: boolean;
  /** Optional pure-math ratio or multiplier badge (e.g. "5 : 2", "× 5/3", "× (2/5)²"); never Chinese */
  label?: string;
  labelOffset?: [number, number];
};

export type SweepAngleAction = MotionActionBase & {
  kind: "sweep-angle";
  vertex: string;
  arm1: string;
  arm2: string;
  radius?: number;
  doubleArc?: boolean;
  /** Draw a perpendicular right-angle square marker instead of a curved arc */
  rightAngle?: boolean;
  label?: string;
  labelOffset?: [number, number];
};

export type GlideAngleAction = MotionActionBase & {
  kind: "glide-angle";
  from: { vertex: string; arm1: string; arm2: string; radius?: number };
  to: { vertex: string; arm1: string; arm2: string; radius?: number };
  doubleArc?: boolean;
  /** Perpendicular curve lift in SVG units (+ or -) */
  curveLift?: number;
  label?: string;
  labelOffset?: [number, number];
  /** Keep glowing arc + label stamped on target after arrival */
  stampTarget?: boolean;
};

export type PulseAngleAction = MotionActionBase & {
  kind: "pulse-angle";
  vertex: string;
  arm1: string;
  arm2: string;
  radius?: number;
  /** Highlight both bounding arms while pulsing (default true) */
  highlightArms?: boolean;
  /** Draw a perpendicular right-angle square marker instead of a curved arc */
  rightAngle?: boolean;
  label?: string;
  labelOffset?: [number, number];
};

export type MotionAction =
  | DrawSegmentAction
  | ArcGlowAction
  | PolyFillAction
  | TransferArrowAction
  | SweepAngleAction
  | GlideAngleAction
  | PulseAngleAction;

export type NarrationCue = {
  id: string;
  /** Clip-local time when this phrase starts being spoken */
  at: number;
  text: string;
  /** Optional Cantonese TTS spoken script override (spaces letters, spells out math symbols) */
  speech?: string;
  /** Optional KaTeX inline expression rendered cleanly alongside prose */
  mathHint?: string;
};

export type FormulaCue = {
  id: string;
  /** Clip-local time when this math line reveals */
  at: number;
  latex: string;
  reasonZh?: string;
  reasonEn?: string;
};

export type TheoremToastCue = {
  id: string;
  /** Clip-local window when this theorem card appears on top-right of canvas */
  start: number;
  end: number;
  tone: MotionTone;
  zh: string;
  en: string;
};

export type ChoiceCheckpoint = {
  kind?: "choice";
  id: string;
  /** Clip-local time when narration begins asking this checkpoint question */
  askAt?: number;
  prompt: string;
  options: Array<{
    id: string;
    label: string;
    correct: boolean;
    feedback: string;
  }>;
  solvedSummary: string;
};

export type AngleHotspot = {
  id: string;
  /** Math label shown on hover / after pick (e.g. "∠BAC") */
  label: string;
  vertex: string;
  arm1: string;
  arm2: string;
  radius?: number;
  /** Larger invisible click wedge radius so tapping acute angles feels effortless */
  hitRadius?: number;
  labelOffset?: [number, number];
  correct: boolean;
  feedback: string;
};

export type PickAnglesCheckpoint = {
  kind: "pick-angles";
  id: string;
  /** Clip-local time when narration begins asking this checkpoint question */
  askAt?: number;
  prompt: string;
  requiredCount: number;
  stageHint?: string;
  hotspots: AngleHotspot[];
  solvedSummary: string;
};

export type MotionCheckpoint = ChoiceCheckpoint | PickAnglesCheckpoint;

export type PersistentStamp =
  | {
      kind: "segment";
      id: string;
      a: string;
      b: string;
      style?: "solid" | "dashed";
      /** Hide the segment stroke and render only its pinned ratio/length pill tag */
      strokeHidden?: boolean;
      parallelCount?: 1 | 2;
      tickCount?: 1 | 2;
      /** Optional pure-math pinned ratio/length label (e.g. "6k", "15k", "25k"); rendered frameless bold-italic with endpoint dots */
      label?: string;
      labelOffset?: [number, number];
      /** Draw glowing endpoint dots at segment ends a and b when label is present (default true) */
      endpointDots?: boolean;
      tone: MotionTone;
    }
  | {
      kind: "angle";
      id: string;
      vertex: string;
      arm1: string;
      arm2: string;
      radius?: number;
      doubleArc?: boolean;
      /** Draw a perpendicular right-angle square marker instead of a curved arc */
      rightAngle?: boolean;
      tone: MotionTone;
      label: string;
      labelOffset?: [number, number];
    }
  | {
      kind: "polygon";
      id: string;
      points: string[];
      tone: MotionTone;
      opacity?: number;
      strokeOutline?: boolean;
      dashedOutline?: boolean;
      fillHidden?: boolean;
      hatch?: boolean;
      label?: string;
      labelOffset?: [number, number];
      labelBox?: boolean;
      leader?: boolean;
    };

export type MotionFocusWindow = {
  id: string;
  /** Clip-local start time (seconds) */
  start: number;
  /** Clip-local end time (seconds) */
  end: number;
  /** IDs of carryForward stamps and/or actions that stay razor-sharp & spotlighted */
  activeIds: string[];
  /** Opacity for non-focused elements (default 0.20) */
  dimOpacity?: number;
  /** Apply soft Gaussian blur to non-focused elements (default true) */
  blur?: boolean;
};

export type MotionClip = {
  id: string;
  stepNo: number;
  title: string;
  phase: "setup" | "solve";
  phaseLabel: string;
  duration: number;
  /** Pre-rendered Cantonese voiceover MP3 path (e.g. /audio/dse-2026-p2-q38/clip-1-read.mp3) */
  audioSrc?: string;
  /** Opacity of base exam figure lines (0.14..1.0) so non-active clutter recedes */
  baseDimOpacity: number;
  camera?: MotionCameraSpec;
  /** Optional voice-synced spotlight windows that keep activeIds sharp while softly blurring everything else */
  focusWindows?: MotionFocusWindow[];
  /** Facts/constructions already established BEFORE this clip starts */
  carryForward?: PersistentStamp[];
  actions: MotionAction[];
  theorems?: TheoremToastCue[];
  narration: NarrationCue[];
  formulas: FormulaCue[];
  checkpoint?: MotionCheckpoint;
  /** Highlight MC choice letter when revealed (e.g., "B") */
  revealChoiceAtEnd?: string;
};

export type CompiledCircle = {
  id: string;
  centerId: string;
  cx: number;
  cy: number;
  r: number;
};

export type CompiledSegment = {
  id: string;
  a: string;
  b: string;
  dashed: boolean;
};

export type CompiledLabel = {
  pointId: string;
  text: string;
  x: number;
  y: number;
};

export type ViewBoxRect = {
  x: number;
  y: number;
  w: number;
  h: number;
};

export type CompiledArc = {
  id: string;
  centerId: string;
  d: string;
  dashed: boolean;
};

export type CompiledMotionScene = {
  points: Record<string, LabPoint2D>;
  circles: CompiledCircle[];
  arcs: CompiledArc[];
  segments: CompiledSegment[];
  labels: CompiledLabel[];
  fullViewBox: ViewBoxRect;
};

export type MotionStemSegment = {
  text: string;
  /** Optional key in lesson.givenHighlights to turn this segment into an interactive hover chip */
  givenKey?: string;
  /** Highlight chip in coral rose as the target to find */
  isTarget?: boolean;
};

export type MotionLesson = {
  id: string;
  questionId: string;
  code: string;
  title: string;
  /** Optional two-stage labels [setupLabel, solveLabel] (defaults to ["逆推", "順推"], e.g. ["建比例尺", "面積傳遞"]) */
  phaseLabels?: [string, string];
  /** Optional target legend label on stage (defaults to "目標角", e.g. "目標面積") */
  legendTargetLabel?: string;
  voiceStyle: string;
  stemZh: string;
  stemEn: string;
  /** Optional structured segments for interactive hover-to-highlight chips in the top stem bar */
  stemSegmentsZh?: MotionStemSegment[];
  stemSegmentsEn?: MotionStemSegment[];
  choices: Array<{ label: string; text: string }>;
  answer: string;
  /** SimpleDiagram ops array compiled via applyOps(emptyDiagram(), baseOps) */
  baseOps: Array<Record<string, unknown>>;
  /** Optional explicit vertex highlight map for hovering given clauses */
  givenHighlights?: Record<
    string,
    {
      label: string;
      segments?: Array<[string, string]>;
      segmentLabels?: Array<{ a: string; b: string; label: string; labelOffset?: [number, number] }>;
      circles?: string[];
      angles?: Array<{ vertex: string; arm1: string; arm2: string; text?: string }>;
      polygons?: Array<{
        points: string[];
        label?: string;
        labelOffset?: [number, number];
        isTarget?: boolean;
      }>;
    }
  >;
  clips: MotionClip[];
};
