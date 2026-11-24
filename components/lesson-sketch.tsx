import type { SketchPreset } from "@/lib/catalogue/types";

const ink = "#2a2c28";
const wash = "#f3f4f1";

export function LessonSketch({ preset }: { preset: SketchPreset }) {
  return (
    <svg viewBox="0 0 320 200" className="mx-auto h-auto w-full max-w-md" role="img">
      <g filter="url(#pencil)" fill="none" stroke={ink} strokeLinecap="round" strokeLinejoin="round">
        {preset === "parabola" ? <Parabola /> : null}
        {preset === "parabola-below" ? <ParabolaBelow /> : null}
        {preset === "line" ? <LineSketch /> : null}
        {preset === "exponential" ? <Exponential /> : null}
        {preset === "circle-angle" ? <CircleAngle /> : null}
        {preset === "circle-axes" ? <CircleAxes /> : null}
        {preset === "right-triangle" ? <RightTriangle /> : null}
        {preset === "included-angle" ? <IncludedAngle /> : null}
        {preset === "trig-ratio" ? <TrigRatio /> : null}
        {preset === "parallel-lines" ? <ParallelLines /> : null}
        {preset === "sector" ? <Sector /> : null}
        {preset === "similar" ? <Similar /> : null}
        {preset === "boxplot" ? <BoxPlot /> : null}
        {preset === "cuboid" ? <Cuboid /> : null}
        {preset === "coordinate" ? <Coordinate /> : null}
        {preset === "bisector" ? <Bisector /> : null}
      </g>
    </svg>
  );
}

function Axes() {
  return (
    <>
      <line x1="28" y1="168" x2="292" y2="168" strokeWidth="1.2" />
      <line x1="48" y1="184" x2="48" y2="22" strokeWidth="1.2" />
    </>
  );
}

function Label({ x, y, children }: { x: number | string; y: number | string; children: string }) {
  return (
    <text x={x} y={y} fill={ink} fontFamily="Noto Sans HK, sans-serif" fontSize="13" textAnchor="middle">
      {children}
    </text>
  );
}

function Parabola() {
  return (
    <>
      <Axes />
      <path d="M48 150 Q 150 20 250 150" strokeWidth="1.6" />
      <line x1="150" y1="36" x2="150" y2="168" strokeDasharray="4 4" strokeWidth="1.1" />
    </>
  );
}

function ParabolaBelow() {
  return (
    <>
      <line x1="24" y1="96" x2="296" y2="96" strokeWidth="1.2" />
      <line x1="48" y1="176" x2="48" y2="28" strokeWidth="1.2" />
      <path d="M70 40 Q 168 210 266 40" strokeWidth="1.6" />
      <line x1="168" y1="28" x2="168" y2="168" strokeDasharray="4 4" strokeWidth="1.1" />
      <circle cx="168" cy="125" r="2.6" fill={ink} stroke="none" />
      <Label x="214" y="132">(2, −1)</Label>
      <Label x="188" y="24">x = 2</Label>
    </>
  );
}

function LineSketch() {
  return (
    <>
      <Axes />
      <line x1="70" y1="150" x2="230" y2="50" strokeWidth="1.6" />
      <path d="M110 150 H150 V118" strokeWidth="1.1" />
      <Label x="86" y="162">(1, 2)</Label>
      <Label x="246" y="48">(4, 8)</Label>
    </>
  );
}

function Exponential() {
  return (
    <>
      <Axes />
      <path d="M48 150 C 90 148, 120 130, 150 100 S 230 30, 270 24" strokeWidth="1.6" />
      <circle cx="48" cy="150" r="2.5" fill={ink} stroke="none" />
      <Label x="70" y="142">(0, 1)</Label>
    </>
  );
}

function CircleAngle() {
  return (
    <>
      <circle cx="160" cy="104" r="62" strokeWidth="1.5" />
      <path d="M160 104 L112 70 L208 70 Z" strokeWidth="1.3" fill={wash} />
      <path d="M112 70 L160 156 L208 70" strokeWidth="1.3" />
      <circle cx="160" cy="104" r="2.4" fill={ink} stroke="none" />
      <Label x="174" y="118">O</Label>
      <Label x="104" y="62">A</Label>
      <Label x="216" y="62">B</Label>
      <Label x="160" y="176">C</Label>
    </>
  );
}

function CircleAxes() {
  return (
    <>
      <Axes />
      <circle cx="120" cy="110" r="42" strokeWidth="1.5" fill={wash} />
      <Label x="120" y="108">(1, −2)</Label>
    </>
  );
}

function RightTriangle() {
  return (
    <>
      <polygon points="50,160 250,160 50,50" strokeWidth="1.6" fill={wash} />
      <path d="M50 140 H70 V160" strokeWidth="1.2" />
      <Label x="150" y="178">a</Label>
      <Label x="34" y="108">b</Label>
      <Label x="160" y="96">c</Label>
    </>
  );
}

function IncludedAngle() {
  return (
    <>
      <polygon points="40,160 280,160 120,48" strokeWidth="1.6" fill={wash} />
      <path d="M78 160 A 40 40 0 0 1 108 132" strokeWidth="1.2" />
      <Label x="100" y="150">30°</Label>
      <Label x="70" y="100">4 cm</Label>
      <Label x="200" y="178">9 cm</Label>
    </>
  );
}

function TrigRatio() {
  return (
    <>
      <polygon points="60,160 250,160 60,48" strokeWidth="1.6" fill={wash} />
      <path d="M60 140 H80 V160" strokeWidth="1.2" />
      <path d="M100 160 A 42 42 0 0 0 86 128" strokeWidth="1.2" />
      <Label x="118" y="148">30°</Label>
      <Label x="40" y="100">x</Label>
      <Label x="170" y="96">10 cm</Label>
    </>
  );
}

function ParallelLines() {
  return (
    <>
      <line x1="30" y1="70" x2="290" y2="70" strokeWidth="1.5" />
      <line x1="30" y1="140" x2="290" y2="140" strokeWidth="1.5" />
      <line x1="90" y1="30" x2="210" y2="180" strokeWidth="1.4" />
      <Label x="46" y="64">70°</Label>
    </>
  );
}

function Sector() {
  return (
    <>
      <path d="M160 120 L230 90 A70 70 0 0 0 120 60 Z" strokeWidth="1.5" fill={wash} />
      <Label x="188" y="112">r</Label>
      <Label x="168" y="88">60°</Label>
    </>
  );
}

function Similar() {
  return (
    <>
      <polygon points="40,150 110,150 70,90" strokeWidth="1.5" fill={wash} />
      <polygon points="150,160 280,160 200,70" strokeWidth="1.5" fill="none" />
      <Label x="75" y="170">ABC</Label>
      <Label x="215" y="178">PQR</Label>
    </>
  );
}

function BoxPlot() {
  return (
    <>
      <line x1="40" y1="100" x2="280" y2="100" strokeWidth="1.2" />
      <line x1="60" y1="80" x2="60" y2="120" strokeWidth="1.3" />
      <rect x="100" y="78" width="90" height="44" strokeWidth="1.4" fill={wash} />
      <line x1="150" y1="78" x2="150" y2="122" strokeWidth="1.4" />
      <line x1="240" y1="80" x2="240" y2="120" strokeWidth="1.3" />
      <line x1="60" y1="100" x2="100" y2="100" strokeWidth="1.2" />
      <line x1="190" y1="100" x2="240" y2="100" strokeWidth="1.2" />
      <Label x="150" y="150">IQR</Label>
    </>
  );
}

function Cuboid() {
  return (
    <>
      <polygon points="70,80 190,80 190,150 70,150" strokeWidth="1.4" fill={wash} />
      <polygon points="70,80 120,50 240,50 190,80" strokeWidth="1.4" />
      <polygon points="190,80 240,50 240,120 190,150" strokeWidth="1.4" />
      <Label x="130" y="168">5</Label>
      <Label x="248" y="90">2</Label>
      <Label x="150" y="42">3</Label>
    </>
  );
}

function Coordinate() {
  return (
    <>
      <Axes />
      <circle cx="90" cy="140" r="3" fill={ink} stroke="none" />
      <circle cx="180" cy="80" r="3" fill={ink} stroke="none" />
      <line x1="90" y1="140" x2="180" y2="80" strokeWidth="1.3" />
      <Label x="78" y="156">A</Label>
      <Label x="196" y="74">B</Label>
    </>
  );
}

function Bisector() {
  return (
    <>
      <line x1="40" y1="150" x2="280" y2="150" strokeWidth="1.4" />
      <line x1="160" y1="40" x2="160" y2="170" strokeDasharray="4 3" strokeWidth="1.3" />
      <Label x="48" y="142">A</Label>
      <Label x="272" y="142">B</Label>
      <Label x="174" y="36">P</Label>
    </>
  );
}
