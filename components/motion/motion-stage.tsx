"use client";

import { useMemo } from "react";
import {
  circleMinorArcPath,
  clamp01,
  computeAngleArcGeo,
  computeFocusViewBox,
  easeInOutCubic,
  easeOutCubic,
  lerpViewBox,
  MOTION_PALETTE,
  quadBezier,
} from "@/lib/motion/scene-compiler";
import type {
  CompiledMotionScene,
  MotionAction,
  MotionClip,
  MotionTone,
  PersistentStamp,
  ViewBoxRect,
} from "@/lib/motion/types";

export type HoverSpotlight = {
  label: string;
  segments?: Array<[string, string]>;
  circles?: string[];
  angles?: Array<{ vertex: string; arm1: string; arm2: string; text?: string }>;
} | null;

type MotionStageProps = {
  scene: CompiledMotionScene;
  clips: MotionClip[];
  clipIndex: number;
  localTime: number;
  hoverSpotlight?: HoverSpotlight;
};

function chevronPath(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  count: 1 | 2 = 1,
): string {
  const dx = bx - ax;
  const dy = by - ay;
  const len = Math.hypot(dx, dy) || 1;
  // Always orient horizontal arrows rightward for readability
  const sign = dx < -1e-3 ? -1 : 1;
  const ux = (dx / len) * sign;
  const uy = (dy / len) * sign;
  const nx = -uy;
  const ny = ux;
  const mx = (ax + bx) / 2;
  const my = (ay + by) / 2;
  const size = 5.5;
  const offsets = count === 2 ? [-4, 4] : [0];
  return offsets
    .map((off) => {
      const cx = mx + ux * off;
      const cy = my + uy * off;
      const p1x = cx - ux * size + nx * (size * 0.75);
      const p1y = cy - uy * size + ny * (size * 0.75);
      const p2x = cx - ux * size - nx * (size * 0.75);
      const p2y = cy - uy * size - ny * (size * 0.75);
      return `M ${p1x.toFixed(1)} ${p1y.toFixed(1)} L ${cx.toFixed(1)} ${cy.toFixed(1)} L ${p2x.toFixed(1)} ${p2y.toFixed(1)}`;
    })
    .join(" ");
}

function actionProgress(action: MotionAction, t: number): number | null {
  if (t < action.start) return null;
  if (t <= action.end) {
    const dur = Math.max(0.05, action.end - action.start);
    return clamp01((t - action.start) / dur);
  }
  return action.linger === false ? null : 1;
}

export function MotionStage({
  scene,
  clips,
  clipIndex,
  localTime,
  hoverSpotlight,
}: MotionStageProps) {
  const clip = clips[clipIndex] || clips[0];
  const prevClip = clipIndex > 0 ? clips[clipIndex - 1] : null;

  const currentCamBox: ViewBoxRect = useMemo(
    () =>
      computeFocusViewBox(
        scene.points,
        clip.camera?.points,
        scene.fullViewBox,
        clip.camera?.pad ?? 42,
      ),
    [scene.points, scene.fullViewBox, clip.camera],
  );

  const prevCamBox: ViewBoxRect = useMemo(
    () =>
      prevClip
        ? computeFocusViewBox(
            scene.points,
            prevClip.camera?.points,
            scene.fullViewBox,
            prevClip.camera?.pad ?? 42,
          )
        : scene.fullViewBox,
    [scene.points, scene.fullViewBox, prevClip],
  );

  // Smooth camera transition over first 0.85s of clip (disabled while hovering stem)
  const activeViewBox = useMemo(() => {
    if (hoverSpotlight) return scene.fullViewBox;
    const camFrac = clamp01(localTime / 0.85);
    return lerpViewBox(prevCamBox, currentCamBox, camFrac);
  }, [hoverSpotlight, scene.fullViewBox, prevCamBox, currentCamBox, localTime]);

  const baseOpacity = hoverSpotlight ? 0.25 : clip.baseDimOpacity;

  // Render subtle label pill halo for dark cinema legibility
  const labelTextStyle = {
    paintOrder: "stroke" as const,
    stroke: "#0b1120",
    strokeWidth: 5,
    strokeLinejoin: "round" as const,
  };

  const renderAngleStamp = (stamp: Extract<PersistentStamp, { kind: "angle" }>, key: string) => {
    const geo = computeAngleArcGeo(
      scene.points,
      stamp.vertex,
      stamp.arm1,
      stamp.arm2,
      stamp.radius ?? 26,
    );
    if (!geo) return null;
    const pal = MOTION_PALETTE[stamp.tone];
    const anchor = geo.labelAnchor((stamp.radius ?? 26) + 15, stamp.labelOffset);
    return (
      <g key={key} opacity={0.86}>
        <path d={geo.wedgePath(1)} fill={pal.fill} />
        <path d={geo.arcPath(1)} fill="none" stroke={pal.stroke} strokeWidth={2.2} />
        {stamp.doubleArc ? (
          <path
            d={geo.arcPath(1, (stamp.radius ?? 26) + 4.5)}
            fill="none"
            stroke={pal.stroke}
            strokeWidth={1.6}
          />
        ) : null}
        <text
          x={anchor.x}
          y={anchor.y}
          fill={pal.stroke}
          fontSize="13.5"
          fontWeight="700"
          textAnchor="middle"
          dominantBaseline="central"
          style={labelTextStyle}
        >
          {stamp.label}
        </text>
      </g>
    );
  };

  return (
    <div
      data-testid="motion-stage"
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1120] shadow-inner"
    >
      {/* Subtle blueprint dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage: "radial-gradient(rgba(148, 163, 184, 0.35) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Camera / Focus indicator badge */}
      <div className="pointer-events-none absolute top-3 left-3 z-10 flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/85 px-2.5 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur-xs">
          <span
            className="size-2 rounded-full"
            style={{
              backgroundColor:
                clip.phase === "solve" ? MOTION_PALETTE.derived.stroke : MOTION_PALETTE.aux.stroke,
            }}
          />
          {hoverSpotlight ? `題幹預覽：${hoverSpotlight.label}` : clip.camera?.label || "全圖視角"}
        </span>
      </div>

      {/* Synced Bilingual Theorem Toast docked in top-right empty margin (zero diagram overlap) */}
      {!hoverSpotlight &&
        (() => {
          const activeTheorem = (clip.theorems || []).find(
            (th) => localTime >= th.start && localTime <= th.end,
          );
          if (!activeTheorem) return null;
          const pal = MOTION_PALETTE[activeTheorem.tone];
          return (
            <div
              key={activeTheorem.id}
              data-testid="motion-theorem-toast"
              className="pointer-events-none absolute top-3 right-3 z-10 max-w-[230px] rounded-xl border border-slate-700/80 bg-slate-900/90 px-3 py-2 shadow-lg backdrop-blur-sm animate-in fade-in slide-in-from-top-1 duration-200"
              style={{ borderLeftWidth: "4px", borderLeftColor: pal.stroke }}
            >
              <p className="text-[9.5px] font-semibold tracking-wider text-slate-400 uppercase">
                本步定理 · Theorem
              </p>
              <p className="mt-0.5 text-[13.5px] leading-snug font-bold" style={{ color: pal.stroke }}>
                {activeTheorem.zh}
              </p>
              <p className="mt-0.5 font-mono text-[11.5px] leading-snug font-semibold text-slate-200">
                {activeTheorem.en}
              </p>
            </div>
          );
        })()}

      {/* Color legend pill */}
      <div className="pointer-events-none absolute bottom-2.5 left-3 z-10 flex flex-wrap items-center gap-3 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 text-[10.5px] text-slate-300 backdrop-blur-xs">
        <span className="inline-flex items-center gap-1">
          <i className="size-2 rounded-full bg-[#38bdf8]" /> 題幹已知
        </span>
        <span className="inline-flex items-center gap-1">
          <i className="size-2 rounded-full bg-[#fb7185]" /> 目標角
        </span>
        <span className="inline-flex items-center gap-1">
          <i className="size-2 rounded-full bg-[#34d399]" /> 輔助線
        </span>
        <span className="inline-flex items-center gap-1">
          <i className="size-2 rounded-full bg-[#fbbf24]" /> 橋樑推理
        </span>
        <span className="inline-flex items-center gap-1">
          <i className="size-2 rounded-full bg-[#c084fc]" /> 算出結果
        </span>
      </div>

      <svg
        data-testid="motion-svg"
        viewBox={`${activeViewBox.x.toFixed(2)} ${activeViewBox.y.toFixed(2)} ${activeViewBox.w.toFixed(2)} ${activeViewBox.h.toFixed(2)}`}
        className="relative z-0 h-full w-full select-none"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* 1. Base Simple-Diagram geometry (dimmed smoothly when spotlighting) */}
        <g opacity={baseOpacity}>
          {scene.circles.map((cir) => (
            <circle
              key={cir.id}
              cx={cir.cx}
              cy={cir.cy}
              r={cir.r}
              fill="none"
              stroke="#cbd5e1"
              strokeWidth={1.9}
            />
          ))}
          {scene.segments.map((seg) => {
            const pa = scene.points[seg.a];
            const pb = scene.points[seg.b];
            if (!pa || !pb) return null;
            return (
              <line
                key={seg.id}
                x1={pa.x}
                y1={pa.y}
                x2={pb.x}
                y2={pb.y}
                stroke="#cbd5e1"
                strokeWidth={1.85}
                strokeDasharray={seg.dashed ? "5 5" : undefined}
                strokeLinecap="round"
              />
            );
          })}
        </g>

        {/* 2. Carry-forward persistent stamps established in previous clips (hidden on hover preview) */}
        {!hoverSpotlight &&
          clip.carryForward?.map((stamp) => {
            if (stamp.kind === "segment") {
              const pa = scene.points[stamp.a];
              const pb = scene.points[stamp.b];
              if (!pa || !pb) return null;
              const pal = MOTION_PALETTE[stamp.tone];
              return (
                <line
                  key={stamp.id}
                  x1={pa.x}
                  y1={pa.y}
                  x2={pb.x}
                  y2={pb.y}
                  stroke={pal.stroke}
                  strokeOpacity={0.78}
                  strokeWidth={2.2}
                  strokeDasharray={stamp.style === "dashed" ? "6 5" : undefined}
                  strokeLinecap="round"
                />
              );
            }
            return renderAngleStamp(stamp, stamp.id);
          })}

        {/* 3. Polygon fills (soft area tint) */}
        {!hoverSpotlight &&
          clip.actions.map((action) => {
            if (action.kind !== "poly-fill") return null;
            const rawP = actionProgress(action, localTime);
            if (rawP === null) return null;
            const easeP = easeOutCubic(rawP);
            const pal = MOTION_PALETTE[action.tone];
            const ptsStr = action.points
              .map((id) => scene.points[id])
              .filter(Boolean)
              .map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`)
              .join(" ");
            if (!ptsStr) return null;
            return (
              <polygon
                key={action.id}
                points={ptsStr}
                fill={pal.stroke}
                fillOpacity={(action.opacity ?? 0.14) * easeP}
                stroke={action.strokeOutline ? pal.stroke : "none"}
                strokeWidth={1.5}
              />
            );
          })}

        {/* 4. Circle arc glows */}
        {!hoverSpotlight &&
          clip.actions.map((action) => {
            if (action.kind !== "arc-glow") return null;
            const rawP = actionProgress(action, localTime);
            if (rawP === null) return null;
            const easeP = easeInOutCubic(rawP);
            const cir = scene.circles.find((c) => c.centerId === action.centerId) || scene.circles[0];
            const pFrom = scene.points[action.from];
            const pTo = scene.points[action.to];
            if (!cir || !pFrom || !pTo) return null;
            const d = circleMinorArcPath(cir, pFrom, pTo, easeP);
            const pal = MOTION_PALETTE[action.tone];
            return (
              <g key={action.id}>
                <path
                  d={d}
                  fill="none"
                  stroke={pal.glow}
                  strokeWidth={(action.strokeWidth ?? 4) + 5}
                  strokeLinecap="round"
                />
                <path
                  d={d}
                  fill="none"
                  stroke={pal.stroke}
                  strokeWidth={action.strokeWidth ?? 4}
                  strokeLinecap="round"
                />
              </g>
            );
          })}

        {/* 5. Animated draw-segment actions (stroke-dashoffset + moving pen tip) */}
        {!hoverSpotlight &&
          clip.actions.map((action) => {
            if (action.kind !== "draw-segment") return null;
            const rawP = actionProgress(action, localTime);
            if (rawP === null) return null;
            const p = easeInOutCubic(rawP);
            const pa = scene.points[action.a];
            const pb = scene.points[action.b];
            if (!pa || !pb) return null;
            const len = Math.hypot(pb.x - pa.x, pb.y - pa.y) || 1;
            const tipX = pa.x + (pb.x - pa.x) * p;
            const tipY = pa.y + (pb.y - pa.y) * p;
            const pal = MOTION_PALETTE[action.tone];
            const sw = action.strokeWidth ?? 2.8;
            return (
              <g key={action.id}>
                {/* Subtle outer glow */}
                <line
                  x1={pa.x}
                  y1={pa.y}
                  x2={tipX}
                  y2={tipY}
                  stroke={pal.glow}
                  strokeWidth={sw + 4}
                  strokeLinecap="round"
                  opacity={0.5}
                />
                {action.style === "dashed" ? (
                  <line
                    x1={pa.x}
                    y1={pa.y}
                    x2={tipX}
                    y2={tipY}
                    stroke={pal.stroke}
                    strokeWidth={sw}
                    strokeDasharray="6 5"
                    strokeLinecap="round"
                  />
                ) : (
                  <line
                    x1={pa.x}
                    y1={pa.y}
                    x2={pb.x}
                    y2={pb.y}
                    stroke={pal.stroke}
                    strokeWidth={sw}
                    strokeDasharray={len}
                    strokeDashoffset={len * (1 - p)}
                    strokeLinecap="round"
                  />
                )}
                {action.parallelCount && p > 0.55 ? (
                  <path
                    d={chevronPath(pa.x, pa.y, pb.x, pb.y, action.parallelCount)}
                    fill="none"
                    stroke={pal.stroke}
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={clamp01((p - 0.55) / 0.35)}
                  />
                ) : null}
                {action.penTip && rawP < 0.99 ? (
                  <circle cx={tipX} cy={tipY} r={4.5} fill="#ffffff" stroke={pal.stroke} strokeWidth={2.2} />
                ) : null}
              </g>
            );
          })}

        {/* 6. Animated angle sweep actions */}
        {!hoverSpotlight &&
          clip.actions.map((action) => {
            if (action.kind !== "sweep-angle") return null;
            const rawP = actionProgress(action, localTime);
            if (rawP === null) return null;
            const p = easeOutCubic(rawP);
            const geo = computeAngleArcGeo(
              scene.points,
              action.vertex,
              action.arm1,
              action.arm2,
              action.radius ?? 28,
            );
            if (!geo) return null;
            const pal = MOTION_PALETTE[action.tone];
            const anchor = geo.labelAnchor((action.radius ?? 28) + 16, action.labelOffset);
            const labelOpacity = clamp01((rawP - 0.45) / 0.35);
            return (
              <g key={action.id}>
                <path d={geo.wedgePath(p)} fill={pal.fill} />
                <path d={geo.arcPath(p)} fill="none" stroke={pal.stroke} strokeWidth={2.6} strokeLinecap="round" />
                {action.doubleArc ? (
                  <path
                    d={geo.arcPath(p, (action.radius ?? 28) + 5)}
                    fill="none"
                    stroke={pal.stroke}
                    strokeWidth={1.9}
                    strokeLinecap="round"
                  />
                ) : null}
                {action.label ? (
                  <text
                    x={anchor.x}
                    y={anchor.y}
                    fill={pal.stroke}
                    fontSize="14.5"
                    fontWeight="800"
                    textAnchor="middle"
                    dominantBaseline="central"
                    opacity={labelOpacity}
                    style={labelTextStyle}
                  >
                    {action.label}
                  </text>
                ) : null}
              </g>
            );
          })}

        {/* 7. Signature 3b1b Glide Angle actions: trail + sliding wedge + arrival stamp */}
        {!hoverSpotlight &&
          clip.actions.map((action) => {
            if (action.kind !== "glide-angle") return null;
            const rawP = actionProgress(action, localTime);
            if (rawP === null) return null;

            const fromGeo = computeAngleArcGeo(
              scene.points,
              action.from.vertex,
              action.from.arm1,
              action.from.arm2,
              action.from.radius ?? 26,
            );
            const toGeo = computeAngleArcGeo(
              scene.points,
              action.to.vertex,
              action.to.arm1,
              action.to.arm2,
              action.to.radius ?? 28,
            );
            if (!fromGeo || !toGeo) return null;

            const pal: { stroke: string; fill: string; glow: string } =
              MOTION_PALETTE[action.tone as MotionTone];
            const trail = quadBezier(
              { x: fromGeo.cx, y: fromGeo.cy },
              { x: toGeo.cx, y: toGeo.cy },
              action.curveLift ?? -36,
            );

            // Travel progress inside [0.12, 0.88]
            const travelT = easeInOutCubic(clamp01((rawP - 0.12) / 0.74));
            const curPos = trail.at(travelT);
            const curRadius =
              fromGeo.radius + (toGeo.radius - fromGeo.radius) * travelT;

            // Interpolate start/sweep angle so the gliding wedge smoothly rotates onto the target
            let startDiff = toGeo.startRad - fromGeo.startRad;
            while (startDiff <= -Math.PI) startDiff += Math.PI * 2;
            while (startDiff > Math.PI) startDiff -= Math.PI * 2;
            const curStart = fromGeo.startRad + startDiff * travelT;
            const curSweep =
              fromGeo.sweepRad + (toGeo.sweepRad - fromGeo.sweepRad) * travelT;

            const p1x = curPos.x + curRadius * Math.cos(curStart);
            const p1y = curPos.y + curRadius * Math.sin(curStart);
            const p2x = curPos.x + curRadius * Math.cos(curStart + curSweep);
            const p2y = curPos.y + curRadius * Math.sin(curStart + curSweep);
            const large = Math.abs(curSweep) > Math.PI ? 1 : 0;
            const sweepFlag = curSweep >= 0 ? 1 : 0;
            const movingWedge = `M ${curPos.x.toFixed(2)} ${curPos.y.toFixed(2)} L ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${curRadius.toFixed(1)} ${curRadius.toFixed(1)} 0 ${large} ${sweepFlag} ${p2x.toFixed(2)} ${p2y.toFixed(2)} Z`;
            const movingArc = `M ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${curRadius.toFixed(1)} ${curRadius.toFixed(1)} 0 ${large} ${sweepFlag} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`;

            const arrived = rawP >= 0.86;
            const trailFade = arrived ? Math.max(0.32, 1 - (rawP - 0.86) * 4) : 0.85;
            const targetAnchor = toGeo.labelAnchor((action.to.radius ?? 28) + 16, action.labelOffset);
            const glideBisector = curStart + curSweep / 2;
            const movingLabelPt = {
              x: curPos.x + (curRadius + 15) * Math.cos(glideBisector),
              y: curPos.y + (curRadius + 15) * Math.sin(glideBisector),
            };

            return (
              <g key={action.id}>
                {/* Subtle source ring */}
                <path d={fromGeo.arcPath(1)} fill="none" stroke={pal.stroke} strokeWidth={1.6} opacity={0.45} />

                {/* Curved trail guide */}
                <path
                  d={trail.d}
                  fill="none"
                  stroke={pal.stroke}
                  strokeWidth={2}
                  strokeDasharray="5 4"
                  opacity={trailFade}
                />

                {/* Moving wedge during flight */}
                {!arrived ? (
                  <g>
                    <path d={movingWedge} fill={pal.fill} stroke={pal.glow} strokeWidth={4} />
                    <path d={movingArc} fill="none" stroke={pal.stroke} strokeWidth={2.8} />
                    {action.label ? (
                      <text
                        x={movingLabelPt.x}
                        y={movingLabelPt.y}
                        fill={pal.stroke}
                        fontSize="14"
                        fontWeight="800"
                        textAnchor="middle"
                        dominantBaseline="central"
                        style={labelTextStyle}
                      >
                        {action.label}
                      </text>
                    ) : null}
                  </g>
                ) : null}

                {/* Target stamped wedge + arrival pulse */}
                {arrived && action.stampTarget !== false ? (
                  <g>
                    <path d={toGeo.wedgePath(1)} fill={pal.fill} />
                    <path d={toGeo.arcPath(1)} fill="none" stroke={pal.stroke} strokeWidth={2.8} />
                    {action.doubleArc ? (
                      <path
                        d={toGeo.arcPath(1, (action.to.radius ?? 28) + 5)}
                        fill="none"
                        stroke={pal.stroke}
                        strokeWidth={2}
                      />
                    ) : null}
                    {action.label ? (
                      <text
                        x={targetAnchor.x}
                        y={targetAnchor.y}
                        fill={pal.stroke}
                        fontSize="14.5"
                        fontWeight="800"
                        textAnchor="middle"
                        dominantBaseline="central"
                        style={labelTextStyle}
                      >
                        {action.label}
                      </text>
                    ) : null}
                  </g>
                ) : null}
              </g>
            );
          })}

        {/* 8. Stem Hover Spotlight (instant pure-given preview on hover) */}
        {hoverSpotlight ? (
          <g>
            {hoverSpotlight.circles?.map((cid) => {
              const cir = scene.circles.find((c) => c.centerId === cid) || scene.circles[0];
              if (!cir) return null;
              return (
                <circle
                  key={`hov-c-${cid}`}
                  cx={cir.cx}
                  cy={cir.cy}
                  r={cir.r}
                  fill="none"
                  stroke={MOTION_PALETTE.given.stroke}
                  strokeWidth={3.2}
                />
              );
            })}
            {hoverSpotlight.segments?.map(([a, b], i) => {
              const pa = scene.points[a];
              const pb = scene.points[b];
              if (!pa || !pb) return null;
              return (
                <line
                  key={`hov-s-${i}`}
                  x1={pa.x}
                  y1={pa.y}
                  x2={pb.x}
                  y2={pb.y}
                  stroke={MOTION_PALETTE.given.stroke}
                  strokeWidth={3.2}
                  strokeLinecap="round"
                />
              );
            })}
            {hoverSpotlight.angles?.map((ang, i) => {
              const geo = computeAngleArcGeo(scene.points, ang.vertex, ang.arm1, ang.arm2, 28);
              if (!geo) return null;
              const isTarget = ang.text === "?";
              const pal = isTarget ? MOTION_PALETTE.target : MOTION_PALETTE.given;
              const anchor = geo.labelAnchor(44);
              return (
                <g key={`hov-a-${i}`}>
                  <path d={geo.wedgePath(1)} fill={pal.fill} />
                  <path d={geo.arcPath(1)} fill="none" stroke={pal.stroke} strokeWidth={2.8} />
                  {ang.text ? (
                    <text
                      x={anchor.x}
                      y={anchor.y}
                      fill={pal.stroke}
                      fontSize="14.5"
                      fontWeight="800"
                      textAnchor="middle"
                      dominantBaseline="central"
                      style={labelTextStyle}
                    >
                      {ang.text}
                    </text>
                  ) : null}
                </g>
              );
            })}
          </g>
        ) : null}

        {/* 9. Vertex letters always crisp on top with dark halo */}
        <g>
          {scene.labels.map((lab) => (
            <text
              key={`lbl-${lab.pointId}`}
              x={lab.x}
              y={lab.y}
              fill="#f8fafc"
              fontSize="15"
              fontWeight="700"
              fontStyle="italic"
              textAnchor="middle"
              dominantBaseline="central"
              style={labelTextStyle}
            >
              {lab.text}
            </text>
          ))}
        </g>
      </svg>
    </div>
  );
}
