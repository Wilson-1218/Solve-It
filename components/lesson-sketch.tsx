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

function Label({ x, y, children, center = false }: { x: number | string; y: number | string; children: string; center?: boolean }) {
  return (
    <text
      x={x}
      y={y}
      fill={ink}
      fontFamily="Noto Sans HK, sans-serif"
      fontSize="13"
      textAnchor="middle"
      dominantBaseline={center ? "middle" : "auto"}
    >
      {children}
    </text>
  );
}

type Pt = { x: number; y: number };

function sweepBetween(a1: number, a2: number, vertex: Pt, through?: Pt) {
  const ccw = (a2 - a1 + Math.PI * 2) % (Math.PI * 2);
  const options = [ccw, ccw - Math.PI * 2];
  if (!through) {
    return Math.abs(options[0]) <= Math.abs(options[1]) ? options[0] : options[1];
  }
  let best = options[0];
  let nearest = Number.POSITIVE_INFINITY;
  for (const sweep of options) {
    const mid = a1 + sweep / 2;
    const distance = Math.hypot(vertex.x + Math.cos(mid) - through.x, vertex.y + Math.sin(mid) - through.y);
    if (distance < nearest) {
      nearest = distance;
      best = sweep;
    }
  }
  return best;
}

/** Angle arc centred on the vertex. Both ends lie on the rays toward the two arms. */
function angleArc(vertex: Pt, arm1: Pt, arm2: Pt, radius: number, through?: Pt) {
  const a1 = Math.atan2(arm1.y - vertex.y, arm1.x - vertex.x);
  const a2 = Math.atan2(arm2.y - vertex.y, arm2.x - vertex.x);
  const sweep = sweepBetween(a1, a2, vertex, through);
  const steps = Math.max(8, Math.ceil(Math.abs(sweep) / (Math.PI / 18)));
  let d = "";
  for (let index = 0; index <= steps; index += 1) {
    const angle = a1 + (sweep * index) / steps;
    const x = vertex.x + Math.cos(angle) * radius;
    const y = vertex.y + Math.sin(angle) * radius;
    d += `${index === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  const mid = a1 + sweep / 2;
  return {
    d,
    at(distance: number): Pt {
      return { x: vertex.x + Math.cos(mid) * distance, y: vertex.y + Math.sin(mid) * distance };
    },
  };
}

function outward(mid: Pt, interior: Pt, amount: number): Pt {
  const dx = mid.x - interior.x;
  const dy = mid.y - interior.y;
  const length = Math.hypot(dx, dy) || 1;
  return { x: mid.x + (dx / length) * amount, y: mid.y + (dy / length) * amount };
}

function besideSide(a: Pt, b: Pt, interior: Pt, amount: number): Pt {
  const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const length = Math.hypot(dx, dy) || 1;
  const candidates = [
    { x: mid.x - (dy / length) * amount, y: mid.y + (dx / length) * amount },
    { x: mid.x + (dy / length) * amount, y: mid.y - (dx / length) * amount },
  ];
  return Math.hypot(candidates[0].x - interior.x, candidates[0].y - interior.y) >
    Math.hypot(candidates[1].x - interior.x, candidates[1].y - interior.y)
    ? candidates[0]
    : candidates[1];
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
  const centre = { x: 160, y: 100 };
  const radius = 58;
  const place = (degrees: number) => {
    const angle = (degrees * Math.PI) / 180;
    return { x: centre.x + Math.cos(angle) * radius, y: centre.y + Math.sin(angle) * radius };
  };
  const A = place(206);
  const B = place(-26);
  const C = place(92);
  const centreArc = angleArc(centre, A, B, 16, { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 });
  const centreArcOuter = angleArc(centre, A, B, 22, { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 });
  const circumference = angleArc(C, A, B, 16, centre);
  const letterA = outward(A, centre, 16);
  const letterB = outward(B, centre, 16);
  const letterC = outward(C, centre, 16);
  return (
    <>
      <circle cx={centre.x} cy={centre.y} r={radius} strokeWidth="1.5" />
      <path d={`M${centre.x} ${centre.y} L${A.x} ${A.y} L${B.x} ${B.y} Z`} strokeWidth="1.3" fill={wash} />
      <path d={`M${A.x} ${A.y} L${C.x} ${C.y} L${B.x} ${B.y}`} strokeWidth="1.3" />
      <path d={centreArc.d} strokeWidth="1.25" />
      <path d={centreArcOuter.d} strokeWidth="1.25" />
      <path d={circumference.d} strokeWidth="1.25" />
      <circle cx={centre.x} cy={centre.y} r="2.4" fill={ink} stroke="none" />
      <Label x={centre.x + 22} y={centre.y + 24}>O</Label>
      <Label x={letterA.x} y={letterA.y}>A</Label>
      <Label x={letterB.x} y={letterB.y}>B</Label>
      <Label x={letterC.x} y={letterC.y}>C</Label>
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
  const A = { x: 36, y: 164 };
  const base = 248;
  const side = (base * 4) / 9;
  const B = { x: A.x + base, y: A.y };
  const C = { x: A.x + side * Math.cos(Math.PI / 6), y: A.y - side * Math.sin(Math.PI / 6) };
  const interior = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
  const mark = angleArc(A, B, C, 18, interior);
  const degree = mark.at(36);
  const four = besideSide(A, C, interior, 22);
  return (
    <>
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} strokeWidth="1.6" fill={wash} />
      <path d={mark.d} strokeWidth="1.25" />
      <Label x={degree.x} y={degree.y} center>30°</Label>
      <Label x={four.x} y={four.y} center>4 cm</Label>
      <Label x={(A.x + B.x) / 2} y={A.y + 16} center>9 cm</Label>
    </>
  );
}

function TrigRatio() {
  const right = { x: 58, y: 164 };
  const acute = { x: 262, y: 164 };
  const top = { x: 58, y: 46 };
  const interior = { x: (right.x + acute.x + top.x) / 3, y: (right.y + acute.y + top.y) / 3 };
  const mark = angleArc(acute, right, top, 28, interior);
  const degree = mark.at(46);
  const hypotenuse = besideSide(acute, top, interior, 22);
  const corner = 16;
  return (
    <>
      <polygon points={`${right.x},${right.y} ${acute.x},${acute.y} ${top.x},${top.y}`} strokeWidth="1.6" fill={wash} />
      <path d={`M${right.x} ${right.y - corner} H${right.x + corner} V${right.y}`} strokeWidth="1.2" />
      <path d={mark.d} strokeWidth="1.25" />
      <Label x={degree.x} y={degree.y} center>30°</Label>
      <Label x={right.x - 16} y={(right.y + top.y) / 2} center>x</Label>
      <Label x={hypotenuse.x} y={hypotenuse.y} center>10 cm</Label>
    </>
  );
}

function ParallelLines() {
  const top = { x: 132, y: 58 };
  const bottomY = 148;
  const theta = (70 * Math.PI) / 180;
  const run = (bottomY - top.y) / Math.tan(theta);
  const bottom = { x: top.x + run, y: bottomY };
  const dir = { x: Math.cos(theta), y: Math.sin(theta) };
  const pad = 26;
  const start = { x: top.x - dir.x * pad, y: top.y - dir.y * pad };
  const end = { x: bottom.x + dir.x * pad, y: bottom.y + dir.y * pad };
  const upper = angleArc(top, { x: top.x + 48, y: top.y }, bottom, 18);
  const lower = angleArc(bottom, { x: bottom.x - 48, y: bottom.y }, top, 18);
  const degree = upper.at(40);
  return (
    <>
      <line x1="28" y1={top.y} x2="292" y2={top.y} strokeWidth="1.5" />
      <line x1="28" y1={bottom.y} x2="292" y2={bottom.y} strokeWidth="1.5" />
      <line x1={start.x} y1={start.y} x2={end.x} y2={end.y} strokeWidth="1.4" />
      <path d={upper.d} strokeWidth="1.25" />
      <path d={lower.d} strokeWidth="1.25" />
      <Label x={degree.x} y={degree.y} center>70°</Label>
    </>
  );
}

function Sector() {
  const centre = { x: 118, y: 156 };
  const radius = 92;
  const left = -108 * (Math.PI / 180);
  const right = -48 * (Math.PI / 180);
  const arm = (angle: number) => ({ x: centre.x + Math.cos(angle) * radius, y: centre.y + Math.sin(angle) * radius });
  const leftArm = arm(left);
  const rightArm = arm(right);
  const rim = angleArc(centre, leftArm, rightArm, radius);
  const mark = angleArc(centre, leftArm, rightArm, 22);
  const degree = mark.at(40);
  const radiusMid = { x: (centre.x + rightArm.x) / 2, y: (centre.y + rightArm.y) / 2 };
  const radiusLabel = outward(radiusMid, degree, 22);
  return (
    <>
      <path d={`M${centre.x} ${centre.y} L${leftArm.x} ${leftArm.y} ${rim.d.replace(/^M[\d.\-]+ [\d.\-]+/, "")} Z`} strokeWidth="1.5" fill={wash} />
      <path d={mark.d} strokeWidth="1.25" />
      <Label x={degree.x} y={degree.y} center>60°</Label>
      <Label x={radiusLabel.x} y={radiusLabel.y} center>r</Label>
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
