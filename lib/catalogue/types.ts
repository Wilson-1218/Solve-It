/**
 * Solve It catalogue.
 *
 * Topic ids are immutable. Reordering a sequence must never change them.
 * A sequence may list the same topic more than once when a book splits it
 * across chapters, or when a paper path returns to it in a later section.
 * That is still one topic record.
 * Compulsory Part ids are `cp-01` … `cp-20`. Junior secondary ids are `j-01` … `j-32`.
 *
 * Year (S4 / S5 / S6) is not a property of a topic. Publishers split books
 * differently, so year lives only on a sequence entry.
 *
 * A later subject (Extended Part, Physics) adds its own id prefix (`m1-`, `m2-`, `phy-`).
 * Questions keep the same tag shape.
 *
 * Do not paste textbook exercises, publisher figures, or HKDSE questions here.
 * Sample lessons and questions in this repo are original.
 */

export type Locale = "zh-HK" | "en";

export type Localized = Record<Locale, string>;

export type SubjectId =
  | "math-compulsory"
  | "math-m1"
  | "math-m2"
  | "math-junior"
  | "physics";

export type SubjectStatus = "active" | "reserved";

export type StrandId =
  | "number-algebra"
  | "measures-shape-space"
  | "data-handling"
  | "further-learning";

/** Curriculum track of an objective or a question. Distinct from difficulty. */
export type LevelTag = "foundation" | "non-foundation";

/** How demanding the item is to complete. Not the same field as `LevelTag`. */
export type Difficulty = "foundation" | "standard" | "exam";

/**
 * Typological public-exam placement.
 * These are not identifiers of a real paper, year, or question number.
 */
/**
 * Typological public-exam placement, or `none` when the item is not a
 * public-paper question and must not be labelled as one.
 */
export type PaperPlacement = "paper1-a1" | "paper1-a2" | "paper1-b" | "paper2" | "none";

export type YearLevel = "S4" | "S5" | "S6";

export type SequenceId =
  | "official"
  | "publisher.oxford"
  | "publisher.pearson"
  | "dse-paper-1"
  | "dse-paper-2";

export type TopicStage = "senior" | "junior";

export type RichRun =
  | { kind: "text"; text: Localized }
  | { kind: "math"; tex: string };

export type RichBlock =
  | { kind: "p"; runs: RichRun[] }
  | { kind: "ul"; items: RichRun[][] }
  | { kind: "math"; tex: string };

/**
 * 2D sketch only. There is no 3D figure engine in this version.
 * `A` / `B` / `C` are geometric slots (left base, right base, apex), not the
 * printed letters. Printed letters live in `vertexLabels`.
 */
export interface TriangleFigure {
  kind: "triangle";
  vertexLabels: Record<"A" | "B" | "C", string>;
  angleLabels?: Partial<Record<"A" | "B" | "C", string>>;
  sideLabels?: Partial<Record<"a" | "b" | "c", string>>;
  /** Relative side lengths and included angle, used only to sketch. */
  sketch?: {
    angleA: number;
    /** Length of AC, the side opposite B. */
    sideB: number;
    /** Length of AB, the side opposite C. */
    sideC: number;
  };
  /** Auxiliary line on the same figure, from the apex to side AB. */
  altitudeToSideC?: boolean;
  altitudeFootLabel?: string;
  caption: Localized;
}

/** Original sketch for a practice item. The drawing is not taken from a paper. */
export interface PlotFigure {
  kind: "plot";
  preset:
    | "dot-rows"
    | "lattice-count"
    | "param-region"
    | "min-vertex"
    | "intercept-region"
    | "mix-region"
    | "asgs-dots"
    | "asgs-theatre"
    | "asgs-doors"
    | "asgs-sectors";
  caption: Localized;
}

/** Two original sets of questionnaire choices. */
export interface ChoiceFigure {
  kind: "choices";
  prompt: Localized;
  sets: Array<{ title: Localized; options: Localized[] }>;
  caption: Localized;
}

export type FigureSpec = TriangleFigure | PlotFigure | ChoiceFigure;

export interface MethodTag {
  /** Open list. A new method does not need a schema change. */
  id: string;
  label: Localized;
}

export interface LearningObjective {
  /** Stable id, e.g. `cp-14.sine`. */
  id: string;
  name: Localized;
  /**
   * Official foundation / non-foundation mark.
   * Leave unset until it has been checked against the curriculum guide.
   */
  level?: LevelTag;
  note?: Localized;
}

export interface Topic {
  id: string;
  subjectId: SubjectId;
  /** Senior Compulsory Part or junior secondary. Not a school year. */
  stage: TopicStage;
  /** Unit number in the curriculum guide. Not a position in some other sequence. */
  officialUnitNumber: number;
  strandId: StrandId;
  name: Localized;
  /** Original one-line scope. Not a quotation from the guide. */
  scope: Localized;
  /**
   * Optional editorial note on foundation vs non-foundation.
   * Not an official quotation. Omit when it would only be a guess.
   */
  foundationNote?: Localized;
  objectives?: LearningObjective[];
}

export interface SequencePhase {
  id: string;
  name: Localized;
  description: Localized;
}

export interface SequenceEntry {
  topicId: string;
  /** Set only when this sequence assigns a school year. Never copy it onto the topic. */
  year?: YearLevel;
  /** Volume or paper section that groups rows. */
  phaseId?: string;
  /**
   * Optional row label: a publisher chapter title, or a short note when the
   * same topic returns in a later section. Not an exam stem.
   */
  label?: Localized;
}

export interface Sequence {
  id: SequenceId;
  subjectId: SubjectId;
  name: Localized;
  shortName: Localized;
  description: Localized;
  status: "ready" | "placeholder";
  /** Shown when the mapping is intentionally empty. */
  placeholderNote?: Localized;
  phases?: SequencePhase[];
  entries: SequenceEntry[];
}

export interface SubjectSection {
  id: string;
  name: Localized;
  status: "shell";
  summary: Localized;
}

export interface Subject {
  id: SubjectId;
  name: Localized;
  shortName: Localized;
  status: SubjectStatus;
  stage: "senior-secondary" | "junior-secondary" | "other";
  description: Localized;
  /** Empty, labelled shells. Not a full syllabus. */
  sections: SubjectSection[];
}

export interface Strand {
  id: StrandId;
  name: Localized;
  description: Localized;
}

/**
 * Locate: what to find, why the move is valid, what to mark on the same figure.
 * The hint is for a stuck student and must not state the final answer.
 */
export interface LocateStep {
  act: "locate";
  id: string;
  find: RichBlock[];
  why: RichBlock[];
  action: RichBlock[];
  hint: RichBlock[];
}

/**
 * Calculate: name the triangle or equation, choose a formula with a reason,
 * substitute without skipping algebra, then close with units or exact form.
 */
export interface CalculateStep {
  act: "calculate";
  id: string;
  identify: RichBlock[];
  /** Open id, e.g. `sine-rule`, `cosine-rule`, `area-sas`, `pythagoras`. */
  formulaId: string;
  formulaName: Localized;
  formulaTex: string;
  formulaReason: RichBlock[];
  algebra: Array<{
    tex: string;
    note?: RichBlock[];
  }>;
  closing: RichBlock[];
  hint: RichBlock[];
}

export type SolutionStep = LocateStep | CalculateStep;

export interface Question {
  id: string;
  subjectId: SubjectId;
  role: "worked-example" | "practice";
  /** Every shipped item is written for this site. */
  provenance: "original";
  primaryTopicId: string;
  additionalTopicIds: string[];
  level: LevelTag;
  difficulty: Difficulty;
  paperPlacement: PaperPlacement;
  /**
   * Private note for ourselves, such as a school-test section.
   * Not shown on the page, and never a public-paper label.
   */
  sourceNote?: Localized;
  methodTags: MethodTag[];
  stem: RichBlock[];
  figure?: FigureSpec;
  /** Locate steps first, then calculate steps. Both acts use `figure` when it exists. */
  steps: SolutionStep[];
}

export type SketchPreset =
  | "parabola"
  | "parabola-below"
  | "line"
  | "exponential"
  | "circle-angle"
  | "circle-axes"
  | "right-triangle"
  | "included-angle"
  | "trig-ratio"
  | "parallel-lines"
  | "sector"
  | "similar"
  | "boxplot"
  | "cuboid"
  | "coordinate"
  | "bisector";

export interface LessonFormula {
  id: string;
  name: Localized;
  /** Empty when the summary has no new formula, only a relation in words. */
  tex: string;
  useWhen: Localized;
}

/** One original mini illustration: locate, then a short calculate. Not a past-paper item. */
export interface LessonIllustration {
  stem: Localized;
  preset?: SketchPreset;
  caption?: Localized;
  locate: Localized;
  steps: Array<{
    methodId: string;
    tex: string;
    note: Localized;
  }>;
  closing: Localized;
}

/**
 * Summary-page shape for 基本教學: recap, key facts, formulae, locating reminders,
 * then one small original illustration. Not a copied textbook summary.
 */
export interface Lesson {
  topicId: string;
  recap: Localized;
  keyFacts: Localized[];
  formulas: LessonFormula[];
  reminders: Localized[];
  /** Quiet foundation / non-foundation orientation. Not an official quotation. */
  levelNote?: Localized;
  illustration: LessonIllustration;
  methodIds: string[];
  /** Only when a full worked example already exists (cp-14). */
  workedExampleId?: string;
}
