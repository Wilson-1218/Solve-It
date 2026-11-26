"use client";

import { useState, type ReactNode } from "react";
import { useLocale } from "@/components/locale-provider";

function Slider({ label, min, max, step, value, onChange }: { label: string; min: number; max: number; step: number; value: number; onChange: (value: number) => void }) {
  return (
    <label className="block text-sm">
      <span className="flex justify-between"><span>{label}</span><span>{value.toFixed(1)}</span></span>
      <input className="mt-1 w-full" type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}

function pathOf(points: Array<[number, number]>) {
  return points.map((point, index) => `${index === 0 ? "M" : "L"}${point[0].toFixed(1)},${point[1].toFixed(1)}`).join(" ");
}

export function FormulaSandbox({ topicId }: { topicId: string }) {
  if (topicId === "cp-09") return <ParabolaBox />;
  if (topicId === "cp-10") return <LineBox />;
  if (topicId === "cp-14") return <TriangleBox />;
  if (topicId === "cp-08") return <FeasibleBox />;
  return null;
}

function Frame({ children, caption, viewBox = "0 0 320 240" }: { children: ReactNode; caption: string; viewBox?: string }) {
  return (
    <div className="sketch mt-3 overflow-visible p-3">
      <svg viewBox={viewBox} className="block h-auto w-full overflow-visible">{children}</svg>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{caption}</p>
    </div>
  );
}

function VertexTag({ x, y, text }: { x: number; y: number; text: string }) {
  const width = 86;
  let tx = x + 10;
  let ty = y - 14;
  if (tx + width > 348) tx = x - width - 8;
  if (tx < 8) tx = 8;
  if (ty < 18) ty = y + 18;
  if (ty > 286) ty = 286;
  return (
    <text x={tx} y={ty} fill="#dc2626" fontSize="12" textAnchor="start">
      {text}
    </text>
  );
}

function ParabolaBox() {
  const { locale } = useLocale();
  const [h, setH] = useState(2);
  const [k, setK] = useState(-1);
  const [reflect, setReflect] = useState<"none" | "x" | "y">("none");
  const ox = 180;
  const oy = 150;
  const unit = 26;
  const X = (x: number) => ox + x * unit;
  const Y = (y: number) => oy - y * unit;
  const sample = (fn: (x: number) => number) => {
    const points: Array<[number, number]> = [];
    for (let x = -3.2; x <= 3.2; x += 0.08) {
      const y = fn(x);
      if (y < -3.4 || y > 3.6) continue;
      points.push([X(x), Y(y)]);
    }
    return pathOf(points);
  };
  const vertex = { x: reflect === "y" ? -h : h, y: reflect === "x" ? -k : k };
  const moved = sample((x) => {
    const shifted = reflect === "y" ? (-x - h) ** 2 + k : (x - h) ** 2 + k;
    return reflect === "x" ? -shifted : shifted;
  });
  const zh = locale === "zh-HK";
  return (
    <div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Slider label="h" min={-3} max={3} step={0.1} value={h} onChange={setH} />
        <Slider label="k" min={-3} max={3} step={0.1} value={k} onChange={setK} />
      </div>
      <div className="mt-2 flex flex-wrap gap-2 text-sm">
        {(["none", "y", "x"] as const).map((item) => (
          <button key={item} type="button" className={`border px-2 py-1 ${reflect === item ? "bg-[#111827] text-white" : ""}`} onClick={() => setReflect(item)}>
            {item === "none" ? (zh ? "不反射" : "No reflection") : item === "y" ? (zh ? "對 y 軸反射" : "Reflect in the y-axis") : (zh ? "對 x 軸反射" : "Reflect in the x-axis")}
          </button>
        ))}
      </div>
      <Frame viewBox="0 0 360 300" caption={zh ? `頂點 (${vertex.x.toFixed(1)}, ${vertex.y.toFixed(1)})。虛線是 y = x²。` : `Vertex (${vertex.x.toFixed(1)}, ${vertex.y.toFixed(1)}). The dashed curve is y = x².`}>
        <line x1={28} y1={oy} x2={332} y2={oy} stroke="#111827" />
        <line x1={ox} y1={24} x2={ox} y2={276} stroke="#111827" />
        <path d={sample((x) => x * x)} fill="none" stroke="#111827" strokeDasharray="4 3" />
        <path d={moved} fill="none" stroke="#dc2626" strokeWidth="2.4" />
        <circle cx={X(vertex.x)} cy={Y(vertex.y)} r="4" fill="#dc2626" />
        <VertexTag x={X(vertex.x)} y={Y(vertex.y)} text={`(${vertex.x.toFixed(1)}, ${vertex.y.toFixed(1)})`} />
      </Frame>
    </div>
  );
}

function LineBox() {
  const { locale } = useLocale();
  const [m, setM] = useState(1);
  const [c, setC] = useState(1);
  const ox = 160;
  const oy = 130;
  const unit = 32;
  const X = (x: number) => ox + x * unit;
  const Y = (y: number) => oy - y * unit;
  const x1 = -3.4;
  const x2 = 3.4;
  const angle = Math.atan(m) * 180 / Math.PI;
  const xInt = Math.abs(m) < 0.05 ? null : -c / m;
  const zh = locale === "zh-HK";
  return (
    <div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Slider label="m" min={-3} max={3} step={0.1} value={m} onChange={setM} />
        <Slider label="c" min={-3} max={3} step={0.1} value={c} onChange={setC} />
      </div>
      <Frame caption={zh ? `傾角 ${angle.toFixed(1)}°。y 截距 ${c.toFixed(1)}${xInt === null ? "。" : `，x 截距 ${xInt.toFixed(1)}。`}` : `Slope angle ${angle.toFixed(1)}°. y-intercept ${c.toFixed(1)}${xInt === null ? "." : `, x-intercept ${xInt.toFixed(1)}.`}`}>
        <line x1={20} y1={oy} x2={300} y2={oy} stroke="#111827" />
        <line x1={ox} y1={16} x2={ox} y2={224} stroke="#111827" />
        <line x1={X(x1)} y1={Y(m * x1 + c)} x2={X(x2)} y2={Y(m * x2 + c)} stroke="#dc2626" strokeWidth="2.4" />
        <path d={`M ${ox + 26} ${oy} A 26 26 0 0 ${m >= 0 ? 0 : 1} ${ox + Math.cos(Math.atan(m)) * 26} ${oy - Math.sin(Math.atan(m)) * 26}`} fill="none" stroke="#2563eb" />
        <circle cx={ox} cy={Y(c)} r="3.5" fill="#dc2626" />
      </Frame>
    </div>
  );
}

function TriangleBox() {
  const { locale } = useLocale();
  const [b, setB] = useState(5);
  const [c, setC] = useState(6);
  const [angle, setAngle] = useState(50);
  const rad = angle * Math.PI / 180;
  const scale = 22;
  const ax = 70;
  const ay = 180;
  const bx = ax + c * scale;
  const by = ay;
  const cx = ax + Math.cos(rad) * b * scale;
  const cy = ay - Math.sin(rad) * b * scale;
  const h = b * Math.sin(rad);
  const side = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(rad));
  const area = 0.5 * b * c * Math.sin(rad);
  const footX = ax + b * Math.cos(rad) * scale;
  const zh = locale === "zh-HK";
  return (
    <div>
      <div className="mt-3 grid gap-3">
        <Slider label={zh ? "b（AC）" : "b (AC)"} min={2} max={8} step={0.1} value={b} onChange={setB} />
        <Slider label={zh ? "c（AB）" : "c (AB)"} min={2} max={8} step={0.1} value={c} onChange={setC} />
        <Slider label={zh ? "A（夾角）" : "A (included)"} min={20} max={150} step={1} value={angle} onChange={setAngle} />
      </div>
      <Frame caption={zh ? `高 h = b sin A = ${h.toFixed(2)}（${angle < 90 ? "銳角，垂足在射線 AB 上" : "鈍角，垂足在 AB 的延長線外"}）。第三邊 a = ${side.toFixed(2)}。面積 ${area.toFixed(2)}。` : `Height h = b sin A = ${h.toFixed(2)} (${angle < 90 ? "acute, foot on ray AB" : "obtuse, foot outside AB"}). Third side a = ${side.toFixed(2)}. Area ${area.toFixed(2)}.`}>
        <polygon points={`${ax},${ay} ${bx},${by} ${cx},${cy}`} fill="#f8fafc" stroke="#111827" strokeWidth="1.6" />
        <line x1={cx} y1={cy} x2={footX} y2={ay} stroke="#dc2626" strokeDasharray="4 3" strokeWidth="2" />
        <text x={ax - 12} y={ay + 16} fontSize="13">A</text>
        <text x={bx + 4} y={ay + 16} fontSize="13">B</text>
        <text x={cx + 4} y={cy - 6} fontSize="13">C</text>
        <text x={footX - 4} y={ay + 16} fill="#dc2626" fontSize="13">D</text>
      </Frame>
    </div>
  );
}

function FeasibleBox() {
  const { locale } = useLocale();
  const vertices = [
    { x: 0, y: 0, name: "O" },
    { x: 4, y: 0, name: "A" },
    { x: 3, y: 2, name: "B" },
    { x: 0, y: 3, name: "C" },
  ];
  const values = vertices.map((vertex) => vertex.x + vertex.y);
  const [level, setLevel] = useState(2);
  const best = vertices.reduce((winner, vertex) => (vertex.x + vertex.y > winner.x + winner.y ? vertex : winner), vertices[0]);
  const worst = vertices.reduce((winner, vertex) => (vertex.x + vertex.y < winner.x + winner.y ? vertex : winner), vertices[0]);
  const ox = 50;
  const oy = 200;
  const unit = 42;
  const X = (x: number) => ox + x * unit;
  const Y = (y: number) => oy - y * unit;
  const near = vertices.find((vertex) => Math.abs(vertex.x + vertex.y - level) < 0.25);
  const zh = locale === "zh-HK";
  return (
    <div>
      <Slider label="P = x + y" min={0} max={5} step={0.1} value={level} onChange={setLevel} />
      <Frame viewBox="0 0 320 250" caption={zh ? `平行線推到 P = ${level.toFixed(1)}。最大在 ${best.name}(${best.x}, ${best.y})，P = ${Math.max(...values)}。最小在 ${worst.name}，P = ${Math.min(...values)}。` : `The parallel line is at P = ${level.toFixed(1)}. Maximum at ${best.name}(${best.x}, ${best.y}), P = ${Math.max(...values)}. Minimum at ${worst.name}, P = ${Math.min(...values)}.`}>
        <line x1={36} y1={oy} x2={280} y2={oy} stroke="#111827" />
        <line x1={ox} y1={28} x2={ox} y2={oy} stroke="#111827" />
        {[1, 2, 3, 4].map((tick) => (
          <g key={`x${tick}`}>
            <line x1={X(tick)} y1={oy - 3} x2={X(tick)} y2={oy + 3} stroke="#111827" />
            <text x={X(tick)} y={oy + 16} fontSize="11" textAnchor="middle">{tick}</text>
          </g>
        ))}
        {[1, 2, 3].map((tick) => (
          <g key={`y${tick}`}>
            <line x1={ox - 3} y1={Y(tick)} x2={ox + 3} y2={Y(tick)} stroke="#111827" />
            <text x={ox - 8} y={Y(tick)} fontSize="11" textAnchor="end" dominantBaseline="middle">{tick}</text>
          </g>
        ))}
        <polygon points={vertices.map((vertex) => `${X(vertex.x)},${Y(vertex.y)}`).join(" ")} fill="#eff6ff" stroke="#111827" />
        <line x1={X(0)} y1={Y(level)} x2={X(level)} y2={Y(0)} stroke="#dc2626" strokeWidth="2.2" />
        {vertices.map((vertex) => {
          const above = vertex.name === "A" || vertex.name === "O";
          return (
            <g key={vertex.name}>
              <circle cx={X(vertex.x)} cy={Y(vertex.y)} r={near?.name === vertex.name ? 6 : 3.5} fill={vertex.name === best.name || vertex.name === worst.name ? "#dc2626" : "#111827"} />
              <text
                x={X(vertex.x) + (vertex.name === "A" ? 14 : vertex.name === "O" ? -8 : 6)}
                y={Y(vertex.y) + (above ? -16 : -6)}
                fontSize="12"
                textAnchor={vertex.name === "O" ? "end" : "start"}
              >
                {vertex.name}
              </text>
            </g>
          );
        })}
      </Frame>
    </div>
  );
}
