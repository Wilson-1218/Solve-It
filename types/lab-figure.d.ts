declare module "@/lib/lab/figure-render.mjs" {
  export const LAB_SVG_SCALE: number;
  export const LAB_SVG_PAD: number;

  export type LabCrop = {
    minX: number;
    minY: number;
    maxX: number;
    maxY: number;
  };

  export type LabPoint2D = {
    x: number;
    y: number;
  };

  export type LabFigurePoint = {
    id: string;
    x: number;
    y: number;
    worldX: number;
    worldY: number;
  };

  export type LabFigureCircle = {
    id: string;
    centerId: string;
    cx: number;
    cy: number;
    r: number;
  };

  export type LabFigureLabel = {
    pointId: string;
    text: string;
    x: number;
    y: number;
    fontSize: number;
  };

  export type LabObstacleBox = {
    x: number;
    y: number;
    w: number;
    h: number;
    kind?: "vertex" | "pill" | "angle" | "rightAngle" | "text" | "point";
    weight?: number;
    label?: string;
  };

  export type LabFigureModel = {
    svg: string;
    viewBox: string;
    viewWidth: number;
    viewHeight: number;
    crop: LabCrop;
    pointsById: Record<string, LabFigurePoint>;
    labelsByPointId: Record<string, LabFigureLabel>;
    staticObstacleBoxes: LabObstacleBox[];
    figureTexts: string[];
    circles: LabFigureCircle[];
  };

  export function computeLabCrop(templateOps: unknown[], allExtraOps?: unknown[]): LabCrop;

  export function buildLabFigureModel(
    templateOps: unknown[],
    activeExtraOps?: unknown[],
    fixedCrop?: LabCrop | null,
  ): LabFigureModel;

  export function angleWedgeGeometry(
    v: LabPoint2D,
    p1: LabPoint2D,
    p2: LabPoint2D,
    radius?: number,
    labelOffset?: number,
    reflex?: boolean,
  ): {
    wedgePath: string;
    arcPath: string;
    doubleArcPath: string;
    labelX: number;
    labelY: number;
    startAngle: number;
    delta: number;
  };

  export function circleArcPath(
    center: LabPoint2D,
    from: LabPoint2D,
    to: LabPoint2D,
    major?: boolean,
  ): {
    path: string;
    midX: number;
    midY: number;
    radius: number;
  };

  export function curvedRegionPath(
    center: LabPoint2D,
    from: LabPoint2D,
    to: LabPoint2D,
    options?: {
      kind?: "sector" | "segment";
      major?: boolean;
      via?: LabPoint2D | null;
      clockwise?: boolean;
    },
  ): {
    kind: "sector" | "segment";
    path: string;
    arcPath: string;
    centerX: number;
    centerY: number;
    midX: number;
    midY: number;
    radius: number;
    largeArcFlag: 0 | 1;
    sweepFlag: 0 | 1;
    delta: number;
  };

  export function polygonCentroid(points: LabPoint2D[]): LabPoint2D;

  export function segmentMidpoint(
    a: LabPoint2D,
    b: LabPoint2D,
    offset?: [number, number],
  ): LabPoint2D;

  export function parallelChevronPaths(
    a: LabPoint2D,
    b: LabPoint2D,
    count?: number,
    size?: number,
    t?: number,
  ): string[];

  export function computeLabPoints(
    templateOps: unknown[],
    allExtraOps?: unknown[],
    fixedCrop?: LabCrop | null,
  ): Record<string, LabFigurePoint>;

  export function rightAngleSquarePath(
    v: LabPoint2D,
    p1: LabPoint2D,
    p2: LabPoint2D,
    size?: number,
  ): {
    squarePath: string;
    wedgePath: string;
    labelX: number;
    labelY: number;
  };

  export function equalTickPaths(
    a: LabPoint2D,
    b: LabPoint2D,
    count?: number,
    size?: number,
    t?: number,
  ): string[];

  export function dedupeDiagramOps<T = unknown>(ops: T[]): T[];
}
