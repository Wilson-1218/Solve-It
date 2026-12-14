"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { MotionStage, type HoverSpotlight } from "@/components/motion/motion-stage";
import { RichMathText } from "@/components/rich-math-text";
import {
  compileSimpleDiagramScene,
  resolveClipAtGlobalTime,
} from "@/lib/motion/scene-compiler";
import type { MotionLesson } from "@/lib/motion/types";
import { cn } from "@/lib/utils";

type MotionPlayerProps = {
  lesson: MotionLesson;
};

export function MotionPlayer({ lesson }: MotionPlayerProps) {
  const scene = useMemo(
    () => compileSimpleDiagramScene(lesson.baseOps),
    [lesson.baseOps],
  );
  const totalDuration = useMemo(
    () => lesson.clips.reduce((sum, c) => sum + c.duration, 0),
    [lesson.clips],
  );

  // Compute global time boundaries for each clip
  const clipRanges = useMemo(
    () =>
      lesson.clips.reduce<
        Array<{ id: string; start: number; end: number; duration: number }>
      >((acc, c) => {
        const start = acc.length > 0 ? acc[acc.length - 1].end : 0;
        acc.push({ id: c.id, start, end: start + c.duration, duration: c.duration });
        return acc;
      }, []),
    [lesson.clips],
  );

  const [globalTime, setGlobalTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<0.75 | 1 | 1.25>(1);
  const [hoverKey, setHoverKey] = useState<string | null>(null);
  const [solvedCheckpoints, setSolvedCheckpoints] = useState<Record<string, boolean>>({});
  const [wrongOptionByCp, setWrongOptionByCp] = useState<Record<string, string | null>>({});
  const [pausedCheckpointId, setPausedCheckpointId] = useState<string | null>(null);
  const [askAiOpen, setAskAiOpen] = useState(false);
  const [stemLang, setStemLang] = useState<"en-q-zh-exp" | "zh-HK">("en-q-zh-exp");

  const resolved = useMemo(
    () => resolveClipAtGlobalTime(lesson.clips, globalTime),
    [lesson.clips, globalTime],
  );
  const { clip, clipIndex, localTime } = resolved;

  const lastTickRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  // 60fps timeline clock (future `<audio>.currentTime` drops directly into this loop)
  useEffect(() => {
    if (!isPlaying) {
      lastTickRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastTickRef.current === null) {
        lastTickRef.current = now;
      }
      const dt = ((now - lastTickRef.current) / 1000) * speed;
      lastTickRef.current = now;

      setGlobalTime((prev) => {
        const next = prev + dt;
        // Check if we crossed the end of a clip with an unsolved checkpoint
        for (let i = 0; i < lesson.clips.length; i += 1) {
          const c = lesson.clips[i];
          const range = clipRanges[i];
          if (
            c.checkpoint &&
            !solvedCheckpoints[c.checkpoint.id] &&
            prev < range.end - 0.04 &&
            next >= range.end - 0.04
          ) {
            setIsPlaying(false);
            setPausedCheckpointId(c.checkpoint.id);
            return range.end - 0.02;
          }
        }
        if (next >= totalDuration) {
          setIsPlaying(false);
          return totalDuration;
        }
        return next;
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, speed, totalDuration, lesson.clips, clipRanges, solvedCheckpoints]);

  const togglePlay = useCallback(() => {
    if (pausedCheckpointId && !solvedCheckpoints[pausedCheckpointId]) {
      return;
    }
    setGlobalTime((t) => (t >= totalDuration - 0.05 ? 0 : t));
    setIsPlaying((p) => !p);
  }, [pausedCheckpointId, solvedCheckpoints, totalDuration]);

  // Spacebar play/pause shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === "Space") {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [togglePlay]);

  const jumpToClip = (idx: number, autoPlay = false) => {
    const r = clipRanges[idx];
    if (!r) return;
    setPausedCheckpointId(null);
    setGlobalTime(r.start + 0.01);
    if (autoPlay) setIsPlaying(true);
  };

  const replayCurrentClip = () => {
    const r = clipRanges[clipIndex];
    if (!r) return;
    setPausedCheckpointId(null);
    setGlobalTime(r.start + 0.01);
    setIsPlaying(true);
  };

  // Active narration line & revealed formulas at `localTime`
  const activeNarrationIdx = useMemo(() => {
    let idx = 0;
    for (let i = 0; i < clip.narration.length; i += 1) {
      if (localTime >= clip.narration[i].at) idx = i;
    }
    return idx;
  }, [clip.narration, localTime]);

  const revealedFormulas = useMemo(
    () => clip.formulas.filter((f) => localTime >= f.at),
    [clip.formulas, localTime],
  );

  const hoverSpotlight: HoverSpotlight = useMemo(() => {
    if (!hoverKey || !lesson.givenHighlights?.[hoverKey]) return null;
    return lesson.givenHighlights[hoverKey];
  }, [hoverKey, lesson.givenHighlights]);

  const activeCheckpoint = clip.checkpoint || null;
  const showCheckpointCard = Boolean(
    activeCheckpoint &&
      (pausedCheckpointId === activeCheckpoint.id ||
        localTime >= clip.duration - 0.25 ||
        solvedCheckpoints[activeCheckpoint.id]),
  );

  const answerRevealed =
    clipIndex === lesson.clips.length - 1 && localTime >= clip.duration - 2.2;

  const hoverChip = (key: string, display: string, isTarget = false) => (
    <button
      type="button"
      onMouseEnter={() => setHoverKey(key)}
      onMouseLeave={() => setHoverKey(null)}
      onFocus={() => setHoverKey(key)}
      onBlur={() => setHoverKey(null)}
      className={cn(
        "mx-0.5 inline-flex items-center rounded px-1.5 py-0.5 font-semibold transition-colors",
        isTarget
          ? "bg-rose-500/15 text-rose-300 ring-1 ring-rose-400/40 hover:bg-rose-500/25"
          : "bg-sky-500/15 text-sky-300 ring-1 ring-sky-400/35 hover:bg-sky-500/25",
      )}
    >
      <RichMathText text={display} />
    </button>
  );

  const activeTheorem = useMemo(
    () =>
      (clip.theorems || []).find(
        (th) => localTime >= th.start && localTime <= th.end,
      ) || null,
    [clip.theorems, localTime],
  );

  const aiContextSnapshot = useMemo(
    () => ({
      questionId: lesson.questionId,
      clipId: clip.id,
      clipStep: `${clip.stepNo}/${lesson.clips.length}`,
      clipTitle: clip.title,
      timestampSec: Number(globalTime.toFixed(1)),
      activeSpokenLine: clip.narration[activeNarrationIdx]?.text || "",
      activeTheorem: activeTheorem ? `${activeTheorem.zh} (${activeTheorem.en})` : null,
      revealedFormulas: revealedFormulas.map((f) => f.latex),
      carriedFacts: (clip.carryForward || []).map((s) =>
        s.kind === "segment" ? `aux segment ${s.a}${s.b}` : `${s.vertex}:${s.label}`,
      ),
    }),
    [lesson.questionId, lesson.clips.length, clip, globalTime, activeNarrationIdx, activeTheorem, revealedFormulas],
  );

  return (
    <div className="lab-wide-page lab-cinema-shell flex min-h-0 w-full flex-1 flex-col overflow-hidden bg-slate-950 text-slate-100">
      {/* ── Top Bar (~40px) ────────────────────────────────────────────────── */}
      <div
        role="region"
        aria-label="Player header"
        className="flex h-10 shrink-0 items-center justify-between border-b border-slate-800 bg-slate-900 px-4"
      >
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-amber-300 ring-1 ring-amber-400/35">
            微電影時間軸 PoC
          </span>
          <h1 className="text-sm font-bold text-white">
            {lesson.code} · {lesson.title}
          </h1>
          <span className="hidden items-center gap-1 rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] text-slate-300 xl:inline-flex">
            <Volume2 className="size-3 text-emerald-400" />
            粵語主力講解 ＋ 中英雙語定理
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-slate-700 bg-slate-800/80 p-0.5 text-[11px]">
            <button
              type="button"
              data-testid="play-lang-en-q"
              onClick={() => setStemLang("en-q-zh-exp")}
              className={cn(
                "rounded px-2 py-0.5 font-semibold transition-colors",
                stemLang === "en-q-zh-exp" ? "bg-sky-500 text-slate-950" : "text-slate-300 hover:text-white",
              )}
            >
              英題粵講
            </button>
            <button
              type="button"
              data-testid="play-lang-zh"
              onClick={() => setStemLang("zh-HK")}
              className={cn(
                "rounded px-2 py-0.5 font-semibold transition-colors",
                stemLang === "zh-HK" ? "bg-sky-500 text-slate-950" : "text-slate-300 hover:text-white",
              )}
            >
              全中文
            </button>
          </div>
          <button
            type="button"
            data-testid="play-ask-ai-btn"
            onClick={() => {
              setIsPlaying(false);
              setAskAiOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/40 bg-indigo-500/15 px-2.5 py-1 text-xs font-semibold text-indigo-200 transition-colors hover:bg-indigo-500/25"
          >
            <Sparkles className="size-3.5 text-indigo-300" />
            問 AI 這一步
          </button>
          <Link
            href="/lab?q=dse-2026-p2-q38"
            className="rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            對照舊版 /lab
          </Link>
        </div>
      </div>

      {/* ── Compact Question Stem & MC Bar ─────────────────────────────────── */}
      <section className="shrink-0 border-b border-slate-800/80 bg-slate-900/55 px-4 py-1.5">
        {stemLang === "en-q-zh-exp" ? (
          <p className="text-[12.5px] leading-snug text-slate-200">
            <RichMathText text="In the figure, $ABCD$ is a circle. $AC$ and $BD$ intersect at $E$. $BD$ is produced to $T$ so that $TC$ is tangent to the circle. Given" />
            {hoverChip("AB // TC", "$AB // TC$")}
            <RichMathText text=". If" />
            {hoverChip("85°", "$\\angle AED = 85^{\\circ}$")}
            <RichMathText text=" and" />
            {hoverChip("23°", "$\\angle CTE = 23^{\\circ}$")}
            <RichMathText text=", then" />
            {hoverChip("∠ADE", "$\\angle ADE =$", true)}
            <span className="ml-1.5 hidden text-[11px] text-slate-400 2xl:inline">
              （懸停亮圖）
            </span>
          </p>
        ) : (
          <p className="text-[12.5px] leading-snug text-slate-200">
            <RichMathText text="在圖中，$ABCD$ 是一個圓。$AC$ 與 $BD$ 相交於點 $E$。把 $BD$ 延長至點 $T$，使得 $TC$ 為該圓的切線。已知" />
            {hoverChip("AB // TC", "$AB // TC$")}
            <RichMathText text="。若" />
            {hoverChip("85°", "$\\angle AED = 85^{\\circ}$")}
            <RichMathText text=" 及" />
            {hoverChip("23°", "$\\angle CTE = 23^{\\circ}$")}
            <RichMathText text="，則" />
            {hoverChip("∠ADE", "$\\angle ADE =$", true)}
            <span className="ml-1.5 hidden text-[11px] text-slate-400 xl:inline">
              （懸停亮圖）
            </span>
          </p>
        )}

        <div className="mt-1.5 grid grid-cols-4 gap-2">
          {lesson.choices.map((ch) => {
            const isAns = answerRevealed && ch.label === lesson.answer;
            return (
              <div
                key={ch.label}
                className={cn(
                  "flex items-center justify-between rounded-lg border px-2.5 py-1 text-xs transition-all",
                  isAns
                    ? "border-emerald-400 bg-emerald-500/20 font-bold text-emerald-200 shadow-sm shadow-emerald-500/10"
                    : "border-slate-800 bg-slate-900/80 text-slate-300",
                )}
              >
                <span>
                  <strong className="mr-1.5 text-slate-100">{ch.label}.</strong>
                  <RichMathText text={ch.text} />
                </span>
                {isAns ? <CheckCircle2 className="size-3.5 text-emerald-400" /> : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Main Cinema Stage (Canvas + Right Synced Script Panel) ─────────── */}
      <main className="flex min-h-0 flex-1 gap-3 p-3">
        <div className="min-w-0 flex-1">
          <MotionStage
            scene={scene}
            clips={lesson.clips}
            clipIndex={clipIndex}
            localTime={localTime}
            hoverSpotlight={hoverSpotlight}
          />
        </div>

        {/* Right Panel: Narration Script + Live Formulas + Interactive Pause */}
        <aside className="flex w-[368px] shrink-0 flex-col justify-between gap-1.5 overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900/90 p-2.5">
          <div className="space-y-2">
            {/* Clip header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
              <div>
                <span
                  className={cn(
                    "inline-block rounded px-2 py-0.5 text-[10.5px] font-bold",
                    clip.phase === "solve"
                      ? "bg-purple-500/20 text-purple-300"
                      : "bg-emerald-500/20 text-emerald-300",
                  )}
                >
                  {clip.phaseLabel} · Clip {clip.stepNo}/{lesson.clips.length}
                </span>
                <h2 className="mt-0.5 text-[13.5px] font-bold text-white">{clip.title}</h2>
              </div>
              <button
                type="button"
                onClick={replayCurrentClip}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2 py-1 text-[11px] font-semibold text-slate-200 hover:bg-slate-700"
                title="重播呢一段"
              >
                <RotateCcw className="size-3" />
                重播本段
              </button>
            </div>

            {/* Spoken Cantonese Teacher Script with live timing highlight */}
            <div className="space-y-1">
              <p className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                老師粵語講解字幕（同步時間軸）
              </p>
              <div className="space-y-1 rounded-xl border border-slate-800/90 bg-slate-950/60 p-2">
                {clip.narration.map((cue, idx) => {
                  if (showCheckpointCard && idx !== activeNarrationIdx) return null;
                  const isCurrent = idx === activeNarrationIdx;
                  const isPast = idx < activeNarrationIdx;
                  return (
                    <p
                      key={cue.id}
                      onClick={() => {
                        const base = clipRanges[clipIndex]?.start ?? 0;
                        setGlobalTime(base + cue.at + 0.05);
                      }}
                      className={cn(
                        "cursor-pointer rounded-lg px-2 py-0.5 text-[12.5px] leading-snug transition-all",
                        isCurrent
                          ? "border-l-2 border-amber-400 bg-amber-400/10 font-medium text-amber-100"
                          : isPast
                            ? "text-slate-400 hover:text-slate-200"
                            : "text-slate-600 hover:text-slate-400",
                      )}
                    >
                      {cue.text}
                    </p>
                  );
                })}
              </div>
            </div>

            {/* Revealed KaTeX Formula Lines */}
            {revealedFormulas.length > 0 ? (
              <div className="space-y-1">
                <p className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                  關鍵算式與依據
                </p>
                <div className="space-y-1">
                  {revealedFormulas.map((f) => (
                    <div
                      key={f.id}
                      className={cn(
                        "rounded-xl border border-slate-800 bg-slate-950/85 px-2.5",
                        showCheckpointCard ? "py-1" : "py-1.5",
                      )}
                    >
                      <div className="text-[14px] text-white">
                        <RichMathText text={`$${f.latex}$`} />
                      </div>
                      {f.reasonZh || f.reasonEn ? (
                        <p className="mt-0.5 flex flex-wrap items-baseline gap-x-1.5 text-[10.5px] font-medium">
                          {f.reasonZh ? (
                            <span className="text-sky-300">依據：{f.reasonZh}</span>
                          ) : null}
                          {f.reasonEn ? (
                            <span className="font-mono text-slate-300/90">· {f.reasonEn}</span>
                          ) : null}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Interactive Checkpoint Card */}
            {showCheckpointCard && activeCheckpoint ? (
              <div
                data-testid="motion-checkpoint"
                className="space-y-1.5 rounded-xl border border-amber-400/40 bg-amber-500/10 p-2"
              >
                <p className="text-xs leading-snug font-bold text-amber-200">
                  ⏸️ 停一停思考：{activeCheckpoint.prompt}
                </p>
                {solvedCheckpoints[activeCheckpoint.id] ? (
                  <div className="space-y-1.5 rounded-lg border border-emerald-400/40 bg-emerald-500/15 p-2 text-xs text-emerald-200">
                    <p className="font-semibold">{activeCheckpoint.solvedSummary}</p>
                    {clipIndex + 1 < lesson.clips.length ? (
                      <button
                        type="button"
                        onClick={() => jumpToClip(clipIndex + 1, true)}
                        className="inline-flex items-center gap-1 rounded-md bg-emerald-500 px-2.5 py-1 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                      >
                        <Play className="size-3 fill-current" />
                        繼續播放 Clip {clipIndex + 2}
                      </button>
                    ) : null}
                  </div>
                ) : (
                  <div className="space-y-1">
                    {activeCheckpoint.options.map((opt) => {
                      const pickedWrong = wrongOptionByCp[activeCheckpoint.id] === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            if (opt.correct) {
                              setSolvedCheckpoints((s) => ({ ...s, [activeCheckpoint.id]: true }));
                              setWrongOptionByCp((w) => ({ ...w, [activeCheckpoint.id]: null }));
                              setPausedCheckpointId(null);
                            } else {
                              setWrongOptionByCp((w) => ({ ...w, [activeCheckpoint.id]: opt.id }));
                            }
                          }}
                          className={cn(
                            "block w-full rounded-lg border px-2.5 py-1 text-left text-xs transition-colors",
                            pickedWrong
                              ? "border-rose-400 bg-rose-500/20 text-rose-200"
                              : "border-slate-700 bg-slate-900/90 text-slate-200 hover:border-amber-400/60 hover:bg-slate-800",
                          )}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                    {wrongOptionByCp[activeCheckpoint.id] ? (
                      <p className="text-[11px] text-rose-300">
                        {
                          activeCheckpoint.options.find(
                            (o) => o.id === wrongOptionByCp[activeCheckpoint.id],
                          )?.feedback
                        }
                      </p>
                    ) : null}
                  </div>
                )}
              </div>
            ) : null}
          </div>

          {/* Bottom quick call-to-action */}
          <div className="flex items-center justify-between border-t border-slate-800 pt-2 text-[11px] text-slate-400">
            <span>拖曳下方進度條或按空白鍵可暫停細看</span>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setAskAiOpen(true);
              }}
              className="font-semibold text-indigo-300 hover:text-indigo-200"
            >
              呢步唔明？問 AI →
            </button>
          </div>
        </aside>
      </main>

      {/* ── Bottom Segmented Timeline Player (~48px) ───────────────────────── */}
      <div
        role="region"
        aria-label="Playback bar"
        className="flex h-12 shrink-0 items-center gap-3 border-t border-slate-800 bg-slate-900 px-4"
      >
        <button
          type="button"
          data-testid="motion-play-toggle"
          onClick={togglePlay}
          className="inline-flex h-8 w-24 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-3 text-xs font-extrabold text-slate-950 transition-colors hover:bg-amber-300"
        >
          {isPlaying ? (
            <>
              <Pause className="size-3.5 fill-current" /> 暫停
            </>
          ) : (
            <>
              <Play className="size-3.5 fill-current" /> {globalTime >= totalDuration - 0.1 ? "重播" : "播放"}
            </>
          )}
        </button>

        {/* Clip Pills */}
        <div className="hidden items-center gap-1 lg:flex">
          {lesson.clips.map((c, idx) => {
            const active = idx === clipIndex;
            const passed = idx < clipIndex;
            return (
              <button
                key={c.id}
                type="button"
                data-testid={`motion-clip-pill-${idx + 1}`}
                onClick={() => jumpToClip(idx)}
                className={cn(
                  "rounded-lg px-2 py-1 text-[11px] font-bold transition-all",
                  active
                    ? "bg-sky-500 text-slate-950"
                    : passed
                      ? "bg-slate-800 text-sky-300 hover:bg-slate-700"
                      : "bg-slate-800/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200",
                )}
              >
                {c.stepNo}
              </button>
            );
          })}
        </div>

        {/* Continuous timeline scrubber */}
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <input
            type="range"
            aria-label="Timeline scrubber"
            min={0}
            max={totalDuration}
            step={0.05}
            value={globalTime}
            onChange={(e) => {
              setIsPlaying(false);
              setPausedCheckpointId(null);
              setGlobalTime(Number(e.target.value));
            }}
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-amber-400"
          />
          <span className="w-20 shrink-0 text-right font-mono text-xs text-slate-300">
            {globalTime.toFixed(1)}s / {totalDuration.toFixed(0)}s
          </span>
        </div>

        {/* Playback Speed */}
        <div className="flex shrink-0 items-center rounded-lg border border-slate-700 bg-slate-800/80 p-0.5 text-[11px]">
          {([0.75, 1, 1.25] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSpeed(s)}
              className={cn(
                "rounded px-1.5 py-0.5 font-semibold",
                speed === s ? "bg-slate-600 text-white" : "text-slate-400 hover:text-slate-200",
              )}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      {/* ── Contextual Ask-AI Preview Modal (Step 3 Gemini API Context Demo) ──── */}
      {askAiOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-indigo-400" />
                <h3 className="text-sm font-bold text-white">
                  針對 Clip {clip.stepNo}（{globalTime.toFixed(1)}s）問 AI（Gemini Context 預覽）
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAskAiOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
              下一步接入 Gemini API 時，Worker 會把以下精確狀態包直接餵給模型（無須 MCP Server），並要求模型回傳口語解答＋要閃爍的圖形邊角 ID：
            </p>
            <pre className="mt-2.5 max-h-60 overflow-auto rounded-xl border border-slate-800 bg-slate-950 p-3 font-mono text-[11px] leading-relaxed text-emerald-300">
              {JSON.stringify(aiContextSnapshot, null, 2)}
            </pre>
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={() => setAskAiOpen(false)}
                className="rounded-lg bg-indigo-500 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-400"
              >
                繼續觀看動畫
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
