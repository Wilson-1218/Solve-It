export type Bilingual = { "zh-HK": string; en: string };

export type MarkingStep = { latex: string; markCode?: string };

export type MarkingScheme = { source?: string; steps: MarkingStep[] };

export type BankPart = {
  id: string;
  label: string;
  stem: string;
  marks: number | null;
  figure: BankFigure | null;
  parts: BankPart[];
  answer?: string;
  markingScheme?: MarkingScheme | null;
  solveItSolution?: import("@/lib/solution/schema").SolveItSolution | null;
};

export type BankFigure = {
  id?: string;
  ops?: unknown[];
  svgPath?: string;
};

export type BankQuestion = {
  id: string;
  year: number;
  paper: "P1" | "P2" | string;
  section: string;
  qNo: number;
  type: string;
  marks: number | null;
  stem: string;
  stemI18n?: Bilingual;
  parts: BankPart[];
  choices: Array<{ label: string; text: string }>;
  choiceFigures?: Array<{ label: string; svg?: string }>;
  table: { rows: string[][] } | null;
  figure: BankFigure | null;
  topics: { primaryTopic: string; topicIds: string[]; strand?: string };
  answer?: string;
  markingScheme?: MarkingScheme | null;
  /** False for every official paper item. True only after a Solution Schema v2 write-up is approved. */
  isRefined?: boolean;
  diagramOps?: unknown[];
  solveItSolution?: import("@/lib/solution/schema").SolveItSolution | null;
  /** @deprecated Phase 1 field. Official items no longer carry it. */
  refined?: boolean;
  solveIt?: {
    methods?: string[];
    locate?: {
      trigger?: Bilingual | string;
      prompt?: Bilingual | string;
      hint?: Bilingual | string;
      solutionOps?: unknown[];
    } | null;
    calculate?: {
      chosen?: Bilingual | string;
      reason?: Bilingual | string;
      steps?: Array<{ tex: string; note?: Bilingual | string; mark?: string; chip?: Bilingual | string }>;
      result?: Bilingual | string;
      trap?: Bilingual | string;
    } | null;
    mc?: {
      answer: string;
      why?: Record<string, Bilingual | string>;
    };
  } | null;
  figureRender?: { viewBox: string; questionSvg: string; locateSvg: string } | null;
};

export function bankTopicId(siteTopicId: string) {
  return siteTopicId.startsWith("j-") ? `jr-${siteTopicId.slice(2)}` : siteTopicId;
}
