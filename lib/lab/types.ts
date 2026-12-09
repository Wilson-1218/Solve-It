import type { BankQuestion } from "../bank/types.ts";

export type LabLocaleText = {
  "zh-HK": string;
  en: string;
};

export type LabLabel = string | LabLocaleText;

export type HighlightTone = "target" | "primary" | "derived" | "secondary" | "auxiliary";

export type HighlightPolygon = {
  points: string[];
  tone: HighlightTone;
  dashed?: boolean;
  strokeHidden?: boolean;
  fillHidden?: boolean;
  leader?: boolean;
  label?: LabLabel;
  labelOffset?: [number, number];
};

export type HighlightCircle = {
  centerId: string;
  tone: HighlightTone;
};

export type HighlightSegment = {
  a: string;
  b: string;
  tone: HighlightTone;
  dashed?: boolean;
  strokeHidden?: boolean;
  parallelCount?: 1 | 2;
  tickCount?: 1 | 2;
  parallelPos?: number;
  tickPos?: number;
  label?: LabLabel;
  labelOffset?: [number, number];
};

export type HighlightAngle = {
  vertex: string;
  arm1: string;
  arm2: string;
  tone: HighlightTone;
  radius?: number;
  doubleArc?: boolean;
  rightAngle?: boolean;
  label?: LabLabel;
  labelOffset?: [number, number];
  reflex?: boolean;
};

export type HighlightCircleArc = {
  centerId: string;
  from: string;
  to: string;
  tone: HighlightTone;
  major?: boolean;
  label?: LabLabel;
  labelOffset?: [number, number];
};

export type HighlightSector = {
  /** "sector" closes through centerId; "segment" closes directly by chord from-to */
  kind?: "sector" | "segment";
  centerId: string;
  from: string;
  to: string;
  /** Optional point on the desired arc (disambiguates semicircles or major/minor choice) */
  via?: string;
  tone: HighlightTone;
  major?: boolean;
  /** Optional explicit screen-space sweep direction (true = clockwise, false = counter-clockwise) */
  clockwise?: boolean;
  dashed?: boolean;
  strokeHidden?: boolean;
  fillHidden?: boolean;
  leader?: boolean;
  label?: LabLabel;
  labelOffset?: [number, number];
};

export type HighlightPoint = {
  id: string;
  tone: HighlightTone;
  label?: LabLabel;
  labelOffset?: [number, number];
  dotHidden?: boolean;
};

export type HighlightArrowAnchor =
  | { kind: "point"; id: string; offset?: [number, number] }
  | {
      kind: "angle";
      vertex: string;
      arm1: string;
      arm2: string;
      radius?: number;
      reflex?: boolean;
      offset?: [number, number];
    }
  | { kind: "polygon"; points: string[]; offset?: [number, number] }
  | {
      kind: "sector";
      centerId: string;
      from: string;
      to: string;
      mode?: "sector" | "segment";
      via?: string;
      major?: boolean;
      clockwise?: boolean;
      offset?: [number, number];
    }
  | { kind: "segment"; a: string; b: string; offset?: [number, number] };

export type HighlightArrow = {
  from: HighlightArrowAnchor;
  to: HighlightArrowAnchor;
  tone: HighlightTone;
  /** Dashed for backwards planning (Part 1); solid for forward value/area transfer (Part 2) */
  dashed?: boolean;
  /** Perpendicular curve bow in SVG viewBox px (positive bends left of from->to, negative bends right) */
  curve?: number;
  label?: LabLabel;
  labelOffset?: [number, number];
};

export type HighlightSpec = {
  id: string;
  caption: LabLocaleText;
  polygons?: HighlightPolygon[];
  sectors?: HighlightSector[];
  segments?: HighlightSegment[];
  angles?: HighlightAngle[];
  circleArcs?: HighlightCircleArc[];
  circles?: HighlightCircle[];
  points?: HighlightPoint[];
  arrows?: HighlightArrow[];
  calloutOffset?: [number, number];
};

export type LabOverlaySpec = Omit<HighlightSpec, "id" | "caption">;

export type ResolvedOverlaySpec = {
  polygons?: Array<Omit<HighlightPolygon, "label"> & { label?: string }>;
  sectors?: Array<Omit<HighlightSector, "label"> & { label?: string }>;
  segments?: Array<Omit<HighlightSegment, "label"> & { label?: string }>;
  angles?: Array<Omit<HighlightAngle, "label"> & { label?: string }>;
  circleArcs?: Array<Omit<HighlightCircleArc, "label"> & { label?: string }>;
  circles?: HighlightCircle[];
  points?: Array<Omit<HighlightPoint, "label"> & { label?: string }>;
  arrows?: Array<Omit<HighlightArrow, "label"> & { label?: string }>;
  calloutOffset?: [number, number];
};

export type ResolvedHighlightSpec = ResolvedOverlaySpec & {
  id: string;
  caption: LabLocaleText;
};

export type GeometryProofReason = {
  id: string;
  zh: string;
  en: string;
};

export type LabStrategy = "backward" | "ratio-area";

export type CinemaPhase = "setup" | "solve";

export type CinemaCallout = {
  /**
   * Standard geometry theorem reason.
   * - `中文` mode: single line `zh`
   * - `英題中解` mode: deliberate 2-line bilingual plaque (`zh` bold + smaller muted HKEAA `en`)
   * - `EN` mode: single line `en`
   */
  theorem?: {
    zh: string;
    en: string;
  };
  /**
   * Non-theorem short cue (e.g., "鎖定目標角" / "Target angle", "統一連比 6:15:25").
   * Stays pure Chinese in `中文` & `英題中解`, pure English in `EN`.
   */
  custom?: LabLocaleText;
  tone: HighlightTone;
  /** Preferred side for outer fixed theorem plaque (defaults to "right") */
  dockSide?: "right" | "left";
  calloutOffset?: [number, number];
};

export type CinemaCheckpointOption = {
  id: string;
  label: LabLocaleText;
  correct: boolean;
  /** Gentle non-spoiler guidance when wrong, or brief confirmation when right */
  hint: LabLocaleText;
};

export type CinemaCheckpoint = {
  id: string;
  prompt: LabLocaleText;
  options: CinemaCheckpointOption[];
};

export type CinemaVisualRatioRow = {
  left: string;
  multiplier: string;
  right: string;
  highlightToken: string;
};

export type CinemaPersistentSuppress =
  | { kind: "angle"; vertex: string; arm1: string; arm2: string }
  | { kind: "polygon"; points: string[] }
  | { kind: "sector"; kindMode?: "sector" | "segment"; centerId: string; from: string; to: string };

export type CinemaFrame = {
  id: string;
  phase: CinemaPhase;
  /** Optional subpart pill for Paper 1 multi-part questions (e.g. "(a)", "(b)") */
  partTag?: string;
  /** Concise 1-line movie subtitle in plain Form-5 language */
  subtitle: LabLocaleText;
  /** Single crisp bilingual formula line (zero Chinese allowed in `en`!) */
  formula?: LabLocaleText;
  /** Optional 2-row visual ratio alignment (e.g., 2:5 ×3 -> 6k:15k / 3:5 ×5 -> 15k:25k) */
  visualRatioAlign?: CinemaVisualRatioRow[];
  /** Active highlight spotlighted on the main figure stage */
  highlight: HighlightSpec;
  /** Single active floating callout bubble on the figure */
  callout?: CinemaCallout;
  /** Persistent marks accumulated on the figure from this frame onward (rewinds cleanly when scrubbing back) */
  persistOverlay?: LabOverlaySpec;
  /** Render `persistOverlay` in the crisp cyan `.lab-ratio-scale-layer`, replacing unscaled edge labels */
  isRatioScalePersist?: boolean;
  /** Temporarily hide previously persisted angle/polygon/sector badges on crowded frames (e.g. final transfer arrow) */
  suppressPersistent?: CinemaPersistentSuppress[];
  /** Solid problem-statement geometry progressively drawn from this frame onward (distinct from dashed aux lines) */
  unlockBaseOps?: Array<Record<string, unknown>>;
  /** Auxiliary geometric constructions unlocked from this frame onward */
  unlockAuxOps?: Array<Record<string, unknown>>;
  /** Optional named camera framing group so multi-stage problems can zoom compactly first then expand */
  cropGroup?: string;
  /** Optional inline micro-checkpoint pausing playback until answered */
  checkpoint?: CinemaCheckpoint;
};

export type CinemaStemSegment = {
  text: LabLocaleText;
  /** Links strictly to a pure given highlight in `givenHighlights` (never aux lines or deductions!) */
  givenId?: string;
  isTarget?: boolean;
};

export type CinemaSetupSummaryItem = {
  badge?: { zh: string; en: string };
  text: LabLocaleText;
};

export type CinemaFinalAnswerItem = {
  /** Optional subpart label such as "(a)" or "(b)" */
  part?: string;
  /** Final answer or proof/judgement conclusion (KaTeX supported; EN must have zero CJK) */
  text: LabLocaleText;
};

export type LabPrototype = {
  id: string;
  questionId: string;
  wave: number;
  topicIds: string[];
  strategy: LabStrategy;
  badge: LabLocaleText;
  title: LabLocaleText;
  topicTag: LabLocaleText;
  /** Optional programmatic SimpleDiagram base ops when bank `question.figure` is null */
  customBaseOps?: Array<Record<string, unknown>>;
  /** True when Frame 0 starts intentionally blank and the figure is drawn progressively sentence by sentence */
  blankStart?: boolean;
  /** Preview SimpleDiagram ops rendered when hovering a `givenId` span on a blank Frame 0 */
  givenBuildOps?: Record<string, Array<Record<string, unknown>>>;
  /** Optional self-contained BankQuestion metadata (enables non-DSE or sandbox questions without modifying all-questions.json) */
  inlineQuestion?: BankQuestion;
  /** Compact stem broken into pure-given hover spans */
  stemSegments: CinemaStemSegment[];
  /** Pure given highlights ONLY — used exclusively on stem hover (zero spoilers, zero aux lines) */
  givenHighlights: Record<string, HighlightSpec>;
  /** Pure target highlight when hovering the red target phrase in stem */
  targetHighlight: HighlightSpec;
  /** Optional override for the compact 1-line persistent target pill (auto-derived if omitted) */
  targetLabel?: LabLocaleText;
  /** Optional per-vertex label position nudge in SVG px (e.g. nudge E slightly clear of chord AC) */
  vertexLabelOffsets?: Record<string, [number, number]>;
  /** 2-segment playback chapter labels */
  partLabels: {
    setup: LabLocaleText;
    solve: LabLocaleText;
  };
  /** Ordered movie frames: Part 1 (`setup`) followed by Part 2 (`solve`); Frame 0 is clean original figure */
  frames: CinemaFrame[];
  /** Pre-solve setup/ratio conclusion displayed at the top of the final Step Summary modal */
  setupSummary?: CinemaSetupSummaryItem[];
  /** Structured final answer(s) for Paper 1 / non-MC questions (supports single or (a)/(b) subparts) */
  finalAnswers?: CinemaFinalAnswerItem[];
  /** Brief takeaway note shown in the final unlocked step-summary view */
  finalTakeaway: LabLocaleText;
};

export function resolveLabLabel(
  label: LabLabel | undefined,
  locale: "zh-HK" | "en",
): string | undefined {
  if (label == null) return undefined;
  return typeof label === "string" ? label : label[locale];
}
