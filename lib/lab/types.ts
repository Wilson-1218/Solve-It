export type LabLocaleText = {
  "zh-HK": string;
  en: string;
};

export type HighlightTone = "target" | "primary" | "derived" | "secondary" | "auxiliary";

export type HighlightPolygon = {
  points: string[];
  tone: HighlightTone;
  dashed?: boolean;
  strokeHidden?: boolean;
  fillHidden?: boolean;
  label?: string;
  labelOffset?: [number, number];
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
  label?: string;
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
  label?: string;
  labelOffset?: [number, number];
  reflex?: boolean;
};

export type HighlightCircleArc = {
  centerId: string;
  from: string;
  to: string;
  tone: HighlightTone;
  major?: boolean;
  label?: string;
  labelOffset?: [number, number];
};

export type HighlightPoint = {
  id: string;
  tone: HighlightTone;
  label?: string;
  labelOffset?: [number, number];
  dotHidden?: boolean;
};

export type HighlightSpec = {
  id: string;
  caption: LabLocaleText;
  polygons?: HighlightPolygon[];
  segments?: HighlightSegment[];
  angles?: HighlightAngle[];
  circleArcs?: HighlightCircleArc[];
  points?: HighlightPoint[];
  calloutOffset?: [number, number];
};

export type LabOverlaySpec = Omit<HighlightSpec, "id" | "caption">;

export type LabReasonChip = {
  id: string;
  label: LabLocaleText;
  highlightId: string;
  tone?: HighlightTone;
  derivedOverlay?: LabOverlaySpec;
};

export type LabStemSegment = {
  text: LabLocaleText;
  translationId?: string;
  isTarget?: boolean;
};

export type DirectMarkKind =
  | "angle"
  | "parallel"
  | "ratio"
  | "area"
  | "rightAngle"
  | "equal"
  | "target";

export type LabDirectMark = {
  id: string;
  kind: DirectMarkKind;
  kindLabel: LabLocaleText;
  stemFact: LabLocaleText;
  markNote: LabLocaleText;
  highlightId: string;
  persistentOverlay: LabOverlaySpec;
};

export type GeometryProofReason = {
  id: string;
  zh: string;
  en: string;
};

export type LabTranslationItem = {
  id: string;
  cue: LabLocaleText;
  translation: LabLocaleText;
  figureAction: LabLocaleText;
  highlightId: string;
  reasonChips: LabReasonChip[];
  proofReasons?: GeometryProofReason[];
  calloutOffset?: [number, number];
  calloutLabel?: LabLocaleText;
};

export type LabReasoningLink = {
  from: LabLocaleText;
  theorem: LabLocaleText;
  to: LabLocaleText;
};

export type LabBackwardNode = {
  id: string;
  layer: number;
  branch?: "A" | "B";
  kind: "goal" | "subgoal" | "bridge" | "given";
  targetExpr: LabLocaleText;
  questionPrompt: LabLocaleText;
  move: LabLocaleText;
  needsLabel?: LabLocaleText;
  reasoning?: LabReasoningLink;
  highlightId: string;
  reasonChips: LabReasonChip[];
  proofReasons?: GeometryProofReason[];
  unlockAuxOps?: Array<Record<string, unknown>>;
  calloutOffset?: [number, number];
  calloutLabel?: LabLocaleText;
};

export type LabForwardStep = {
  step: number;
  title: LabLocaleText;
  latex: string | string[];
  explanation: LabLocaleText;
  highlightId: string;
  reasonChips: LabReasonChip[];
  proofReasons?: GeometryProofReason[];
  calloutOffset?: [number, number];
  calloutLabel?: LabLocaleText;
};

export type LabDistractor = {
  choice: string;
  why: LabLocaleText;
  check: LabLocaleText;
};

export type LabStrategy = "backward" | "ratio-area";

export type LabRatioAreaVariant = "A" | "B" | "C";

export type LabRatioScaleStep = {
  id: string;
  title: LabLocaleText;
  formula: LabLocaleText;
  detail: LabLocaleText;
  figureAction?: LabLocaleText;
  highlightId: string;
  reasonChips: LabReasonChip[];
  proofReasons?: GeometryProofReason[];
  scaleOverlay?: LabOverlaySpec;
  unlockAuxOps?: Array<Record<string, unknown>>;
  calloutOffset?: [number, number];
  calloutLabel?: LabLocaleText;
};

export type LabPrototype = {
  id: string;
  questionId: string;
  wave?: number;
  topicIds?: string[];
  strategy?: LabStrategy;
  strategyVariant?: LabRatioAreaVariant;
  badge: LabLocaleText;
  title: LabLocaleText;
  topicTag: LabLocaleText;
  summary: LabLocaleText;
  stemSegments: LabStemSegment[];
  targetHighlightId: string;
  directMarks: LabDirectMark[];
  translations: LabTranslationItem[];
  backwardNodes: LabBackwardNode[];
  ratioScaleSteps?: LabRatioScaleStep[];
  forwardSteps: LabForwardStep[];
  takeaway: LabLocaleText;
  commonTrap: LabLocaleText;
  distractors: LabDistractor[];
  highlights: Record<string, HighlightSpec>;
};
