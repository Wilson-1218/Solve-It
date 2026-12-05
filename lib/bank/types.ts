export type Bilingual = { "zh-HK": string; en: string };

export type MarkingStep = { latex: string; markCode?: string };

export type MarkingScheme = { source?: string; steps: MarkingStep[] };

export type MarkingStepZh = { textZh?: string; latex: string; markCode?: string };

export type MarkingSchemeZh = { source?: string; steps: MarkingStepZh[] };

export type BankPart = {
  id: string;
  label: string;
  stem: string;
  stemZh?: string;
  marks: number | null;
  table?: { rows: string[][] } | null;
  tableZh?: { rows: string[][] } | null;
  figure: BankFigure | null;
  parts: BankPart[];
  answer?: string;
  answerZh?: string;
  markingScheme?: MarkingScheme | null;
  markingSchemeZh?: MarkingSchemeZh | null;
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
  sectionZh?: string;
  paperTitleZh?: string;
  qNo: number;
  type: string;
  marks: number | null;
  stem: string;
  stemZh?: string;
  stemI18n?: Bilingual;
  parts: BankPart[];
  choices: Array<{ label: string; text: string }>;
  choicesZh?: Array<{ label: string; text: string }>;
  choiceFigures?: Array<{ label: string; svg?: string }>;
  table: { rows: string[][] } | null;
  tableZh?: { rows: string[][] } | null;
  figure: BankFigure | null;
  topics: { primaryTopic: string; topicIds: string[]; strand?: string };
  answer?: string;
  answerZh?: string;
  markingScheme?: MarkingScheme | null;
  markingSchemeZh?: MarkingSchemeZh | null;
  zhSource?: string;
  isRefined?: boolean;
  diagramOps?: unknown[];
};

export function bankTopicId(siteTopicId: string) {
  return siteTopicId.startsWith("j-") ? `jr-${siteTopicId.slice(2)}` : siteTopicId;
}
