import type { ChoiceFigure, Locale, PlotFigure } from "@/lib/catalogue/types";

const ink = "#2a2c28";
const wash = "#e7eee6";

export function QuestionSketch({
  figure,
  locale,
}: {
  figure: PlotFigure | ChoiceFigure;
  locale: Locale;
}) {
  if (figure.kind === "choices") return <ChoiceCard figure={figure} locale={locale} />;
  return (
    <svg viewBox="0 0 320 200" className="mx-auto h-auto w-full max-w-md" role="img">
      <g fill="none" stroke={ink} strokeLinecap="round" strokeLinejoin="round">
        {figure.preset === "dot-rows" ? <DotRows locale={locale} /> : null}
        {figure.preset === "lattice-count" ? <LatticeCount /> : null}
        {figure.preset === "param-region" ? <ParamRegion /> : null}
        {figure.preset === "min-vertex" ? <MinVertex /> : null}
        {figure.preset === "intercept-region" ? <InterceptRegion /> : null}
        {figure.preset === "mix-region" ? <MixRegion /> : null}
        {figure.preset === "asgs-dots" ? <AsgsDots /> : null}
        {figure.preset === "asgs-theatre" ? <AsgsTheatre locale={locale} /> : null}
        {figure.preset === "asgs-doors" ? <AsgsDoors /> : null}
        {figure.preset === "asgs-sectors" ? <AsgsSectors /> : null}
      </g>
    </svg>
  );
}

function Label({ x, y, children, size = 12 }: { x: number; y: number; children: string; size?: number }) {
  return (
    <text x={x} y={y} fill={ink} stroke="none" fontFamily="Noto Sans HK, sans-serif" fontSize={size} textAnchor="middle">
      {children}
    </text>
  );
}

function DotRows({ locale }: { locale: Locale }) {
  const rows = [4, 9, 14];
  return (
    <>
      {rows.map((count, row) => {
        const y = 48 + row * 48;
        const start = 160 - ((count - 1) * 14) / 2;
        return (
          <g key={row}>
            {Array.from({ length: count }, (_, index) => (
              <circle key={index} cx={start + index * 14} cy={y} r="3.2" fill={ink} stroke="none" />
            ))}
            <Label x={28} y={y + 4}>{locale === "zh-HK" ? `第 ${row + 1} 行` : `Row ${row + 1}`}</Label>
          </g>
        );
      })}
    </>
  );
}

function axis(xMax: number, yMax: number) {
  const X = (x: number) => 46 + (x / xMax) * 240;
  const Y = (y: number) => 168 - (y / yMax) * 140;
  return { X, Y };
}

function LatticeCount() {
  const { X, Y } = axis(4, 4);
  const kept = [
    [0, 0], [1, 0], [2, 0], [3, 0], [4, 0],
    [1, 1], [2, 1], [3, 1],
    [2, 2],
  ];
  return (
    <>
      <line x1={X(0)} y1={Y(0)} x2={X(4)} y2={Y(0)} strokeWidth="1.2" />
      <line x1={X(0)} y1={Y(0)} x2={X(0)} y2={Y(4)} strokeWidth="1.2" />
      <line x1={X(0)} y1={Y(4)} x2={X(4)} y2={Y(0)} strokeWidth="1.4" />
      <line x1={X(0)} y1={Y(1)} x2={X(3)} y2={Y(4)} strokeWidth="1.3" strokeDasharray="5 4" />
      {kept.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={X(x)} cy={Y(y)} r="3.1" fill={ink} stroke="none" />
      ))}
      <Label x={X(4) + 16} y={Y(0) + 4}>x</Label>
      <Label x={X(0) - 14} y={Y(4) + 4}>y</Label>
      <Label x={X(3.35)} y={Y(2.55)}>x + y = 4</Label>
      <Label x={X(1.7)} y={Y(3.55)}>y = x + 1</Label>
    </>
  );
}

function ParamRegion() {
  const { X, Y } = axis(9, 5);
  const poly = [
    [0, 0], [9, 0], [5, 4], [0, 4],
  ].map(([x, y]) => `${X(x)},${Y(y)}`).join(" ");
  return (
    <>
      <polygon points={poly} fill={wash} strokeWidth="1.4" />
      <line x1={X(0)} y1={Y(0)} x2={X(9)} y2={Y(0)} strokeWidth="1.2" />
      <line x1={X(0)} y1={Y(0)} x2={X(0)} y2={Y(5)} strokeWidth="1.2" />
      <line x1={X(6)} y1={Y(0)} x2={X(9)} y2={Y(3)} strokeWidth="1.2" strokeDasharray="5 4" />
      <Label x={X(4.5)} y={Y(0) + 16}>x</Label>
      <Label x={X(0) - 12} y={Y(4.6)}>y</Label>
      <Label x={X(2)} y={Y(4) - 8}>y = 4</Label>
      <Label x={X(7.2)} y={Y(1.5)}>x + y = 9</Label>
      <Label x={X(8)} y={Y(2.5)}>y = x − 6</Label>
    </>
  );
}

function MinVertex() {
  const { X, Y } = axis(6, 4);
  const poly = [
    [0, 0], [6, 0], [4, 2], [0, 4],
  ].map(([x, y]) => `${X(x)},${Y(y)}`).join(" ");
  return (
    <>
      <polygon points={poly} fill={wash} strokeWidth="1.4" />
      <line x1={X(0)} y1={Y(0)} x2={X(6)} y2={Y(0)} strokeWidth="1.2" />
      <line x1={X(0)} y1={Y(0)} x2={X(0)} y2={Y(4)} strokeWidth="1.2" />
      <Label x={X(6) - 8} y={Y(0) + 16}>(6, 0)</Label>
      <Label x={X(4) + 28} y={Y(2)}>(4, 2)</Label>
      <Label x={X(0) + 28} y={Y(4) - 6}>(0, 4)</Label>
      <Label x={X(0) + 24} y={Y(0) + 16}>(0, 0)</Label>
    </>
  );
}

function InterceptRegion() {
  const { X, Y } = axis(4, 3);
  const poly = [
    [1, 1], [8 / 3, 1], [1, 9 / 4],
  ].map(([x, y]) => `${X(x)},${Y(y)}`).join(" ");
  return (
    <>
      <line x1={X(0)} y1={Y(0)} x2={X(4)} y2={Y(0)} strokeWidth="1.2" />
      <line x1={X(0)} y1={Y(0)} x2={X(0)} y2={Y(3)} strokeWidth="1.2" />
      <line x1={X(4)} y1={Y(0)} x2={X(0)} y2={Y(3)} strokeWidth="1.45" />
      <polygon points={poly} fill={wash} strokeWidth="1.3" />
      <line x1={X(1)} y1={Y(0)} x2={X(1)} y2={Y(2.6)} strokeWidth="1.15" />
      <line x1={X(0)} y1={Y(1)} x2={X(3)} y2={Y(1)} strokeWidth="1.15" />
      <Label x={X(3.2)} y={Y(0.85)}>L</Label>
      <Label x={X(1) - 14} y={Y(1.7)}>x = 1</Label>
      <Label x={X(2.3)} y={Y(1) - 8}>y = 1</Label>
    </>
  );
}

function MixRegion() {
  const { X, Y } = axis(4, 4);
  const poly = [
    [0, 0], [2, 0], [7 / 3, 1 / 3], [1, 3], [0, 4],
  ].map(([x, y]) => `${X(x)},${Y(y)}`).join(" ");
  return (
    <>
      <polygon points={poly} fill={wash} strokeWidth="1.4" />
      <line x1={X(0)} y1={Y(0)} x2={X(4)} y2={Y(0)} strokeWidth="1.2" />
      <line x1={X(0)} y1={Y(0)} x2={X(0)} y2={Y(4)} strokeWidth="1.2" />
      <Label x={X(2.7)} y={Y(0.55)}>x − y = 2</Label>
      <Label x={X(2.15)} y={Y(1.7)}>2x + y = 5</Label>
      <Label x={X(0.9)} y={Y(3.35)}>x + y = 4</Label>
      <Label x={X(3.6)} y={Y(0) + 16}>x</Label>
      <Label x={X(0) - 12} y={Y(3.7)}>y</Label>
    </>
  );
}

function AsgsDots() {
  const arms = [1, 2, 3];
  return (
    <>
      {arms.map((n, index) => {
        const ox = 48 + index * 78;
        const stem = n + 1;
        return (
          <g key={n}>
            {Array.from({ length: stem }, (_, i) => (
              <circle key={`s${i}`} cx={ox} cy={150 - i * 14} r="3" fill={ink} stroke="none" />
            ))}
            {Array.from({ length: n }, (_, i) => (
              <circle key={`l${i}`} cx={ox - 12 - i * 12} cy={150 - (stem - 1) * 14 - 12 - i * 10} r="3" fill={ink} stroke="none" />
            ))}
            {Array.from({ length: n }, (_, i) => (
              <circle key={`r${i}`} cx={ox + 12 + i * 12} cy={150 - (stem - 1) * 14 - 12 - i * 10} r="3" fill={ink} stroke="none" />
            ))}
            <Label x={ox} y={176}>{`T${n}`}</Label>
          </g>
        );
      })}
      <Label x={286} y={100}>⋯</Label>
    </>
  );
}

function AsgsTheatre({ locale }: { locale: Locale }) {
  const row = (y: number, start: string, end: string, seats: number) => (
    <>
      {Array.from({ length: seats }, (_, index) => (
        <rect key={`${y}-${index}`} x={78 + index * 22} y={y} width="18" height="16" strokeWidth="1.1" />
      ))}
      <line x1={78 + seats * 22} y1={y + 8} x2={214} y2={y + 8} strokeWidth="1.1" strokeDasharray="3 3" />
      <rect x={218} y={y} width="18" height="16" strokeWidth="1.1" />
      <Label x={87} y={y - 4} size={10}>{start}</Label>
      <Label x={227} y={y - 4} size={10}>{end}</Label>
    </>
  );
  return (
    <>
      <Label x={40} y={36} size={11}>{locale === "en" ? "1st" : "第 1 行"}</Label>
      {row(28, "001", "018", 4)}
      <Label x={40} y={92} size={11}>{locale === "en" ? "2nd" : "第 2 行"}</Label>
      {row(84, "019", "039", 5)}
    </>
  );
}

function AsgsDoors() {
  const doors = [92, 74, 58, 44];
  return (
    <>
      {doors.map((w, index) => {
        const x = 160 - w / 2;
        const y = 168 - index * 6;
        const h = w * 0.72;
        return (
          <path
            key={w}
            d={`M${x} ${y} V${y - h} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y - h} V${y}`}
            strokeWidth="1.3"
          />
        );
      })}
    </>
  );
}

function AsgsSectors() {
  const ox = 58;
  const oy = 164;
  const leg = 120;
  const radii = [leg / Math.SQRT2, leg / 2, leg / (2 * Math.SQRT2)];
  return (
    <>
      <line x1={ox} y1={oy} x2={ox + leg} y2={oy} strokeWidth="1.3" />
      <line x1={ox} y1={oy} x2={ox} y2={oy - leg} strokeWidth="1.3" />
      <line x1={ox} y1={oy - leg} x2={ox + leg} y2={oy} strokeWidth="1.3" />
      {radii.slice(0, 2).map((radius) => (
        <line
          key={radius}
          x1={ox}
          y1={oy - radius}
          x2={ox + radius}
          y2={oy}
          strokeWidth="1.05"
        />
      ))}
      {radii.map((radius) => (
        <path
          key={`arc-${radius}`}
          d={`M${ox} ${oy - radius} A${radius} ${radius} 0 0 0 ${ox + radius} ${oy}`}
          strokeWidth="1.15"
        />
      ))}
      <path d={`M${ox} ${oy - 8} h8 v8`} strokeWidth="1.1" />
      <circle cx={ox + leg / 2} cy={oy - leg / 2} r="2.3" fill={ink} stroke="none" />
      <Label x={ox - 10} y={oy + 16}>O</Label>
      <Label x={ox} y={oy - leg - 6}>A₁</Label>
      <Label x={ox + leg + 12} y={oy + 4}>B₁</Label>
      <Label x={ox + leg / 2 + 14} y={oy - leg / 2 - 4}>C₁</Label>
      <Label x={ox + radii[0] + 2} y={oy + 16}>B₂</Label>
    </>
  );
}

function ChoiceCard({ figure, locale }: { figure: ChoiceFigure; locale: Locale }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {figure.sets.map((set) => (
        <div key={set.title.en} className="border border-foreground/70 px-3 py-2">
          <p className="text-sm font-semibold">{set.title[locale]}</p>
          <ul className="mt-2 space-y-1 text-sm leading-6">
            {set.options.map((option) => (
              <li key={option.en}>☐ {option[locale]}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
