"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flag,
  List,
  Mic,
  Pause,
  PenTool,
  Play,
  RotateCcw,
  SkipForward,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  AudioQaFlagModal,
  AudioQaQueueDrawer,
  type AudioQaFlagTarget,
} from "@/components/motion/audio-qa-panel";
import { LessonPicker } from "@/components/motion/lesson-picker";
import {
  MotionStage,
  type HoverSpotlight,
  type InteractiveAnglePickState,
  type MotionSketchState,
} from "@/components/motion/motion-stage";
import { RichMathText } from "@/components/rich-math-text";
import type { SketchColor, SketchStroke, SketchTool } from "@/lib/lab/sketch-utils";
import {
  createAudioQaId,
  getEmptyAudioQaEntries,
  getEmptyAudioQaReviewed,
  loadAudioQaEntries,
  loadAudioQaReviewed,
  saveAudioQaEntries,
  saveAudioQaReviewed,
  subscribeAudioQaStore,
  type AudioQaEntry,
  type AudioQaTag,
} from "@/lib/motion/audio-qa-store";
import { resolveEffectiveCueSpeech } from "@/lib/motion/cantonese-tts-lexicon";
import {
  compileSimpleDiagramScene,
  MOTION_PALETTE,
  resolveClipAtGlobalTime,
} from "@/lib/motion/scene-compiler";
import type {
  AngleHotspot,
  MotionLesson,
  PickAnglesCheckpoint,
} from "@/lib/motion/types";
import { cn } from "@/lib/utils";

type MotionPlayerProps = {
  lesson: MotionLesson;
  lessons?: readonly MotionLesson[];
  onSelectLesson?: (lessonId: string, seekGlobalTime?: number) => void;
  qaMode?: boolean;
  initialGlobalTime?: number;
};

export function MotionPlayer({
  lesson,
  lessons,
  onSelectLesson,
  qaMode = false,
  initialGlobalTime = 0,
}: MotionPlayerProps) {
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

  // Partition clips into 逆推 (setup) and 順推 (solve) groups
  const { setupEntries, solveEntries, setupEndPct } = useMemo(() => {
    const setup: Array<{ idx: number; localNo: number; id: string }> = [];
    const solve: Array<{ idx: number; localNo: number; id: string }> = [];
    let setupDur = 0;
    lesson.clips.forEach((c, idx) => {
      if (c.phase === "setup") {
        setup.push({ idx, localNo: setup.length + 1, id: c.id });
        setupDur += c.duration;
      } else {
        solve.push({ idx, localNo: solve.length + 1, id: c.id });
      }
    });
    return {
      setupEntries: setup,
      solveEntries: solve,
      setupEndPct: totalDuration > 0 ? (setupDur / totalDuration) * 100 : 50,
    };
  }, [lesson.clips, totalDuration]);

  const clampedInitialTime =
    initialGlobalTime > 0 ? Math.min(initialGlobalTime, Math.max(0, totalDuration - 0.1)) : 0;

  const [globalTime, setGlobalTime] = useState(clampedInitialTime);
  const [hasStartedPlayback, setHasStartedPlayback] = useState(
    Boolean(qaMode || clampedInitialTime > 0),
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [playMode, setPlayMode] = useState<"continuous" | "step">("continuous");
  const [speed, setSpeed] = useState<0.75 | 1 | 1.25 | 1.5>(1);
  const [hoverKey, setHoverKey] = useState<string | null>(null);
  const [solvedCheckpoints, setSolvedCheckpoints] = useState<Record<string, boolean>>({});
  const [wrongOptionByCp, setWrongOptionByCp] = useState<Record<string, string | null>>({});
  const [pickedAnglesByCp, setPickedAnglesByCp] = useState<Record<string, string[]>>({});
  const [triedWrongAnglesByCp, setTriedWrongAnglesByCp] = useState<Record<string, string[]>>({});
  const [pickFeedbackByCp, setPickFeedbackByCp] = useState<
    Record<string, { tone: "good" | "bad"; text: string } | null>
  >({});
  const [hoveredHotspotId, setHoveredHotspotId] = useState<string | null>(null);
  const [pausedCheckpointId, setPausedCheckpointId] = useState<string | null>(null);
  const [pausedClipEndIdx, setPausedClipEndIdx] = useState<number | null>(null);
  const [askAiOpen, setAskAiOpen] = useState(false);
  const [stemLang, setStemLang] = useState<"en-q-zh-exp" | "zh-HK">("en-q-zh-exp");
  const [mobileStemOpen, setMobileStemOpen] = useState(true);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  // Audio QA mode (`?qa=1`) state — dormant when qaMode === false
  const [qaSkipPauses, setQaSkipPauses] = useState(true);
  const [qaShowSpeech, setQaShowSpeech] = useState(true);
  const qaEntries = useSyncExternalStore(
    subscribeAudioQaStore,
    qaMode ? loadAudioQaEntries : getEmptyAudioQaEntries,
    getEmptyAudioQaEntries,
  );
  const qaReviewed = useSyncExternalStore(
    subscribeAudioQaStore,
    qaMode ? loadAudioQaReviewed : getEmptyAudioQaReviewed,
    getEmptyAudioQaReviewed,
  );
  const [qaFlagTarget, setQaFlagTarget] = useState<AudioQaFlagTarget | null>(null);
  const [qaDrawerOpen, setQaDrawerOpen] = useState(false);

  // Isolated student draft sketch state (strictly hidden whenever animation plays)
  const [sketchMode, setSketchMode] = useState(false);
  const [sketchTool, setSketchTool] = useState<SketchTool>("line");
  const [sketchColor, setSketchColor] = useState<SketchColor>("orange");
  const [sketchStrokes, setSketchStrokes] = useState<SketchStroke[]>([]);

  const resolved = useMemo(
    () => resolveClipAtGlobalTime(lesson.clips, globalTime),
    [lesson.clips, globalTime],
  );
  const { clip, clipIndex, localTime } = resolved;

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const loadedAudioSrcRef = useRef<string>("");
  const audioFallbackRef = useRef<boolean>(false);
  const pendingSeekRef = useRef<number | null>(null);
  const readyListenerRef = useRef<(() => void) | null>(null);
  const lastTickRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const globalTimeRef = useRef<number>(globalTime);

  useEffect(() => {
    globalTimeRef.current = globalTime;
  }, [globalTime]);

  // Eagerly preload Clip 1 as soon as the lesson mounts so first Play starts with zero network stall
  useEffect(() => {
    const audio = audioRef.current;
    const firstSrc = lesson.clips[0]?.audioSrc;
    if (!audio || !firstSrc) return;
    if (loadedAudioSrcRef.current !== firstSrc) {
      loadedAudioSrcRef.current = firstSrc;
      audioFallbackRef.current = false;
      pendingSeekRef.current = null;
      audio.src = firstSrc;
      audio.preload = "auto";
      audio.load();
    }
  }, [lesson.id, lesson.clips]);

  const startAudioAt = useCallback(
    (targetIdx: number, targetLocalSec: number) => {
      const audio = audioRef.current;
      const targetClip = lesson.clips[targetIdx];
      if (!audio || !targetClip?.audioSrc || isMuted) return;

      const desiredSrc = targetClip.audioSrc;
      const clampedSec = Math.max(0, Math.min(targetLocalSec, Math.max(0, targetClip.duration - 0.08)));

      // Clean up any stale loadedmetadata listener from an earlier clip switch
      if (readyListenerRef.current) {
        audio.removeEventListener("loadedmetadata", readyListenerRef.current);
        readyListenerRef.current = null;
      }

      // Avoid restarting/stuttering if this exact clip is already playing at this position
      if (
        loadedAudioSrcRef.current === desiredSrc &&
        !audio.paused &&
        !audio.ended &&
        Math.abs(audio.currentTime - clampedSec) < 0.25
      ) {
        audio.playbackRate = speed;
        audio.muted = isMuted;
        audioFallbackRef.current = false;
        return;
      }

      audioFallbackRef.current = false;
      pendingSeekRef.current = clampedSec > 0.15 ? clampedSec : null;

      const playFromTarget = () => {
        audio.playbackRate = speed;
        audio.muted = isMuted;
        try {
          if (Math.abs(audio.currentTime - clampedSec) > 0.12 || audio.ended) {
            audio.currentTime = clampedSec;
          }
        } catch {
          // ignore if media not seekable yet
        }
        void audio
          .play()
          .then(() => {
            audioFallbackRef.current = false;
          })
          .catch((err: unknown) => {
            // AbortError happens when switching clips rapidly; only fall back to RAF on real autoplay/media block
            const name = err && typeof err === "object" && "name" in err ? String(err.name) : "";
            if (name !== "AbortError") {
              audioFallbackRef.current = true;
            }
          });
      };

      if (loadedAudioSrcRef.current !== desiredSrc) {
        loadedAudioSrcRef.current = desiredSrc;
        audio.src = desiredSrc;
        audio.load();
        const onReady = () => {
          audio.removeEventListener("loadedmetadata", onReady);
          if (readyListenerRef.current === onReady) {
            readyListenerRef.current = null;
          }
          if (loadedAudioSrcRef.current === desiredSrc) {
            playFromTarget();
          }
        };
        if (audio.readyState >= 1) {
          playFromTarget();
        } else {
          readyListenerRef.current = onReady;
          audio.addEventListener("loadedmetadata", onReady);
          if (clampedSec <= 0.15) {
            // Kick off play inside the user-gesture turn so mobile/Safari keeps autoplay unlocked
            playFromTarget();
          }
        }
      } else {
        playFromTarget();
      }
    },
    [lesson.clips, isMuted, speed],
  );

  // Sync audio playbackRate & mute state live whenever user toggles speed or mute
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.playbackRate = speed;
    audio.muted = isMuted;
    if (isMuted) {
      audio.pause();
    } else if (isPlaying) {
      const res = resolveClipAtGlobalTime(lesson.clips, globalTimeRef.current);
      startAudioAt(res.clipIndex, res.localTime);
    }
  }, [speed, isMuted, isPlaying, lesson.clips, startAudioAt]);

  // Pause audio immediately whenever playback pauses
  useEffect(() => {
    if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  // 60fps Audio Master Clock (strictly locked to `<audio>.currentTime` when voice is active;
  // holds position during cold network buffering and waits for `audio.ended` so the final cue never gets cut off)
  useEffect(() => {
    if (!isPlaying) {
      lastTickRef.current = null;
      return;
    }

    const startResolved = resolveClipAtGlobalTime(lesson.clips, globalTimeRef.current);
    startAudioAt(startResolved.clipIndex, startResolved.localTime);

    const tick = (now: number) => {
      if (lastTickRef.current === null) {
        lastTickRef.current = now;
      }
      const dt = ((now - lastTickRef.current) / 1000) * speed;
      lastTickRef.current = now;

      const prev = globalTimeRef.current;
      const curResolved = resolveClipAtGlobalTime(lesson.clips, prev);
      const curIdx = curResolved.clipIndex;
      const curClip = curResolved.clip;
      const curRange = clipRanges[curIdx];
      const audio = audioRef.current;

      const useAudioMaster = Boolean(
        audio && !isMuted && curClip.audioSrc && !audioFallbackRef.current && !audio.error,
      );

      let next = prev;
      if (useAudioMaster && audio) {
        if (loadedAudioSrcRef.current !== curClip.audioSrc) {
          // Clip audio is switching; hold visual clock cleanly until ready
          next = prev;
        } else if (audio.ended) {
          pendingSeekRef.current = null;
          next = curRange.end;
        } else if (
          !audio.paused &&
          !audio.seeking &&
          audio.readyState >= 2 &&
          Number.isFinite(audio.currentTime)
        ) {
          if (pendingSeekRef.current !== null) {
            if (Math.abs(audio.currentTime - pendingSeekRef.current) < 0.45) {
              pendingSeekRef.current = null;
              next = curRange.start + Math.min(audio.currentTime, Math.max(0, curClip.duration - 0.06));
            } else {
              next = prev;
            }
          } else {
            // Lock 1:1 to `<audio>.currentTime` and hold at `duration - 0.06` until `audio.ended` fires
            // so minor MP3 encoder padding or initial buffering NEVER cuts off the final spoken sentence
            next = curRange.start + Math.min(audio.currentTime, Math.max(0, curClip.duration - 0.06));
          }
        } else {
          // Audio is buffering (`readyState < 2`) or seeking: hold timeline instead of drifting ahead
          next = prev;
        }
      } else {
        // Muted / no audioSrc / autoplay blocked fallback
        next = prev + dt;
      }

      const crossedEnd = useAudioMaster
        ? Boolean(audio && loadedAudioSrcRef.current === curClip.audioSrc && audio.ended)
        : prev < curRange.end - 0.04 && next >= curRange.end - 0.04;
      if (crossedEnd) {
        // 1. Pause at an unsolved interactive Checkpoint (skipped during ?qa=1 fast audio audit when qaSkipPauses is enabled)
        if (
          curClip.checkpoint &&
          !solvedCheckpoints[curClip.checkpoint.id] &&
          !(qaMode && qaSkipPauses)
        ) {
          audio?.pause();
          setIsPlaying(false);
          setPausedCheckpointId(curClip.checkpoint.id);
          setPausedClipEndIdx(null);
          const stopAt = curRange.end - 0.02;
          globalTimeRef.current = stopAt;
          setGlobalTime(stopAt);
          return;
        }

        // 2. In "逐段停" (step) mode, pause cleanly at the end of every non-final clip
        if (playMode === "step" && curIdx < lesson.clips.length - 1) {
          audio?.pause();
          setIsPlaying(false);
          setPausedClipEndIdx(curIdx);
          const stopAt = curRange.end - 0.02;
          globalTimeRef.current = stopAt;
          setGlobalTime(stopAt);
          return;
        }

        // 3. Last clip finished
        if (curIdx >= lesson.clips.length - 1) {
          audio?.pause();
          setIsPlaying(false);
          setPausedClipEndIdx(null);
          globalTimeRef.current = totalDuration;
          setGlobalTime(totalDuration);
          return;
        }

        // 4. Continuous mode: seamlessly advance into next clip & fire next clip audio
        const nextClipStart = clipRanges[curIdx + 1].start + 0.01;
        globalTimeRef.current = nextClipStart;
        setGlobalTime(nextClipStart);
        startAudioAt(curIdx + 1, 0);
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      if (next >= totalDuration) {
        audio?.pause();
        setIsPlaying(false);
        setPausedClipEndIdx(null);
        globalTimeRef.current = totalDuration;
        setGlobalTime(totalDuration);
        return;
      }

      globalTimeRef.current = next;
      setGlobalTime(next);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [
    isPlaying,
    isMuted,
    speed,
    playMode,
    totalDuration,
    lesson.clips,
    clipRanges,
    solvedCheckpoints,
    startAudioAt,
    qaMode,
    qaSkipPauses,
  ]);

  const toggleSketchMode = useCallback(() => {
    setSketchMode((prev) => {
      const next = !prev;
      if (next) {
        audioRef.current?.pause();
        setIsPlaying(false);
      }
      return next;
    });
  }, []);

  const jumpToClip = useCallback(
    (idx: number, autoPlay = false) => {
      const r = clipRanges[idx];
      if (!r) return;
      setSketchMode(false);
      setHasStartedPlayback(true);
      setPausedCheckpointId(null);
      setPausedClipEndIdx(null);
      const nextT = r.start + 0.01;
      globalTimeRef.current = nextT;
      setGlobalTime(nextT);
      if (autoPlay) {
        setIsPlaying(true);
        startAudioAt(idx, 0);
      } else {
        audioRef.current?.pause();
        setIsPlaying(false);
      }
    },
    [clipRanges, startAudioAt],
  );

  const togglePlay = useCallback(() => {
    if (pausedCheckpointId && !solvedCheckpoints[pausedCheckpointId]) {
      return;
    }
    // If paused at end of a clip in step mode, pressing Play jumps smoothly into the next clip
    if (!isPlaying && pausedClipEndIdx !== null && pausedClipEndIdx + 1 < lesson.clips.length) {
      jumpToClip(pausedClipEndIdx + 1, true);
      return;
    }
    setPausedClipEndIdx(null);
    if (!isPlaying) {
      // Strictly hide student draft strokes as soon as explanation animation starts
      setSketchMode(false);
      setHasStartedPlayback(true);
      const targetT = globalTimeRef.current >= totalDuration - 0.05 ? 0 : globalTimeRef.current;
      globalTimeRef.current = targetT;
      setGlobalTime(targetT);
      const targetRes = resolveClipAtGlobalTime(lesson.clips, targetT);
      startAudioAt(targetRes.clipIndex, targetRes.localTime);
      setIsPlaying(true);
    } else {
      audioRef.current?.pause();
      setIsPlaying(false);
    }
  }, [
    pausedCheckpointId,
    solvedCheckpoints,
    isPlaying,
    pausedClipEndIdx,
    lesson.clips,
    jumpToClip,
    totalDuration,
    startAudioAt,
  ]);

  const replayCurrentClip = () => {
    const r = clipRanges[clipIndex];
    if (!r) return;
    setSketchMode(false);
    setHasStartedPlayback(true);
    setPausedCheckpointId(null);
    setPausedClipEndIdx(null);
    const nextT = r.start + 0.01;
    globalTimeRef.current = nextT;
    setGlobalTime(nextT);
    setIsPlaying(true);
    startAudioAt(clipIndex, 0);
  };

  // Active narration line & revealed formulas at `localTime`
  const activeNarrationIdx = useMemo(() => {
    let idx = 0;
    for (let i = 0; i < clip.narration.length; i += 1) {
      if (localTime >= clip.narration[i].at) idx = i;
    }
    return idx;
  }, [clip.narration, localTime]);

  const replayCueAt = useCallback(
    (targetClipIdx: number, cueLocalAt: number) => {
      const r = clipRanges[targetClipIdx];
      if (!r) return;
      const clampedLocal = Math.max(0, Math.min(cueLocalAt, Math.max(0, r.duration - 0.1)));
      const nextGlobal = r.start + clampedLocal + 0.01;
      setSketchMode(false);
      setHasStartedPlayback(true);
      setPausedCheckpointId(null);
      setPausedClipEndIdx(null);
      globalTimeRef.current = nextGlobal;
      setGlobalTime(nextGlobal);
      setIsPlaying(true);
      startAudioAt(targetClipIdx, clampedLocal);
    },
    [clipRanges, startAudioAt],
  );

  const replayCurrentCue = useCallback(() => {
    const cue = clip.narration[activeNarrationIdx];
    replayCueAt(clipIndex, cue ? cue.at : 0);
  }, [clip.narration, activeNarrationIdx, clipIndex, replayCueAt]);

  const seekRelativeSec = useCallback(
    (deltaSec: number) => {
      const nextT = Math.max(0, Math.min(totalDuration - 0.05, globalTimeRef.current + deltaSec));
      const res = resolveClipAtGlobalTime(lesson.clips, nextT);
      setSketchMode(false);
      setHasStartedPlayback(true);
      setPausedCheckpointId(null);
      setPausedClipEndIdx(null);
      globalTimeRef.current = nextT;
      setGlobalTime(nextT);
      if (isPlaying) {
        startAudioAt(res.clipIndex, res.localTime);
      }
    },
    [totalDuration, lesson.clips, isPlaying, startAudioAt],
  );

  const openFlagForCue = useCallback(
    (targetCueIdx?: number) => {
      const idx = targetCueIdx ?? activeNarrationIdx;
      const cue = clip.narration[idx] ?? clip.narration[0];
      if (!cue) return;
      audioRef.current?.pause();
      setIsPlaying(false);
      const clipStart = clipRanges[clipIndex]?.start ?? 0;
      setQaFlagTarget({
        lessonId: lesson.id,
        lessonCode: lesson.code,
        clipId: clip.id,
        clipIndex: clipIndex + 1,
        clipTitle: clip.title,
        cueId: cue.id,
        cueIndex: idx + 1,
        cueAt: cue.at,
        globalTime: clipStart + cue.at,
        cueText: cue.text,
        effectiveSpeech: resolveEffectiveCueSpeech(cue),
        hasCustomSpeech: Boolean(cue.speech && cue.speech.trim().length > 0),
      });
    },
    [activeNarrationIdx, clip, clipIndex, clipRanges, lesson.id, lesson.code],
  );

  const handleSaveQaFlag = useCallback(
    (
      payload: {
        tags: AudioQaTag[];
        badWord: string;
        addToLexicon: boolean;
        suggestedSpeech: string;
        note: string;
      },
      resumeAfterSave: boolean,
    ) => {
      if (!qaFlagTarget) return;
      const entry: AudioQaEntry = {
        id: createAudioQaId(),
        createdAt: Date.now(),
        ...qaFlagTarget,
        tags: payload.tags,
        badWord: payload.badWord.trim() || undefined,
        addToLexicon: payload.addToLexicon || undefined,
        suggestedSpeech: payload.suggestedSpeech.trim() || undefined,
        note: payload.note.trim() || undefined,
      };
      saveAudioQaEntries([...loadAudioQaEntries(), entry]);
      setQaFlagTarget(null);
      if (resumeAfterSave) {
        const targetRes = resolveClipAtGlobalTime(lesson.clips, globalTimeRef.current);
        startAudioAt(targetRes.clipIndex, targetRes.localTime);
        setIsPlaying(true);
      }
    },
    [qaFlagTarget, lesson.clips, startAudioAt],
  );

  const handleDeleteQaEntry = useCallback((id: string) => {
    saveAudioQaEntries(loadAudioQaEntries().filter((item) => item.id !== id));
  }, []);

  const handleClearQaEntries = useCallback(() => {
    saveAudioQaEntries([]);
  }, []);

  const handleToggleReviewed = useCallback((lessonId: string) => {
    const prev = loadAudioQaReviewed();
    saveAudioQaReviewed({ ...prev, [lessonId]: !prev[lessonId] });
  }, []);

  const handleJumpNextUnreviewed = useCallback(() => {
    if (!lessons || !onSelectLesson) return;
    const curIdx = lessons.findIndex((l) => l.id === lesson.id);
    for (let offset = 1; offset <= lessons.length; offset += 1) {
      const candidate = lessons[(curIdx + offset) % lessons.length];
      if (!qaReviewed[candidate.id] && candidate.id !== lesson.id) {
        onSelectLesson(candidate.id);
        return;
      }
    }
    // All reviewed: simply advance to next lesson
    const nextLesson = lessons[(curIdx + 1) % lessons.length];
    if (nextLesson && nextLesson.id !== lesson.id) {
      onSelectLesson(nextLesson.id);
    }
  }, [lessons, onSelectLesson, lesson.id, qaReviewed]);

  const handleJumpFromQaDrawer = useCallback(
    (lessonId: string, seekTime?: number) => {
      if (lessonId === lesson.id) {
        if (typeof seekTime === "number") {
          const res = resolveClipAtGlobalTime(lesson.clips, seekTime);
          replayCueAt(res.clipIndex, res.localTime);
        }
        return;
      }
      onSelectLesson?.(lessonId, seekTime);
    },
    [lesson.id, lesson.clips, onSelectLesson, replayCueAt],
  );

  const qaFlaggedCueIds = useMemo(() => {
    if (!qaMode) return new Set<string>();
    const set = new Set<string>();
    for (const e of qaEntries) {
      if (e.lessonId === lesson.id && e.clipId === clip.id) {
        set.add(e.cueId);
      }
    }
    return set;
  }, [qaMode, qaEntries, lesson.id, clip.id]);

  // Spacebar play/pause + `?qa=1` audio audit hotkeys (R replay cue, [ / ] ±2s, M flag current cue)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (qaFlagTarget || qaDrawerOpen || askAiOpen) return;
      if (e.code === "Space") {
        e.preventDefault();
        togglePlay();
        return;
      }
      if (!qaMode) return;
      if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        replayCurrentCue();
      } else if (e.key === "[") {
        e.preventDefault();
        seekRelativeSec(-2);
      } else if (e.key === "]") {
        e.preventDefault();
        seekRelativeSec(2);
      } else if (e.key === "m" || e.key === "M") {
        e.preventDefault();
        openFlagForCue();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    togglePlay,
    qaMode,
    qaFlagTarget,
    qaDrawerOpen,
    askAiOpen,
    replayCurrentCue,
    seekRelativeSec,
    openFlagForCue,
  ]);

  const revealedFormulas = useMemo(
    () => clip.formulas.filter((f) => localTime >= f.at),
    [clip.formulas, localTime],
  );

  const hoverSpotlight: HoverSpotlight = useMemo(() => {
    if (!hoverKey || !lesson.givenHighlights?.[hoverKey]) return null;
    return lesson.givenHighlights[hoverKey];
  }, [hoverKey, lesson.givenHighlights]);

  const activeCheckpoint = clip.checkpoint || null;
  const checkpointAskAt = activeCheckpoint
    ? (activeCheckpoint.askAt ?? clip.duration - 0.25)
    : Number.POSITIVE_INFINITY;
  const showCheckpointCard = Boolean(
    activeCheckpoint &&
      !(qaMode && qaSkipPauses) &&
      (pausedCheckpointId === activeCheckpoint.id || localTime >= checkpointAskAt),
  );

  const handlePickAngle = useCallback(
    (cp: PickAnglesCheckpoint, hs: AngleHotspot) => {
      if (solvedCheckpoints[cp.id]) return;
      if (hs.correct) {
        const existing = pickedAnglesByCp[cp.id] || [];
        const nextPicked = existing.includes(hs.id) ? existing : [...existing, hs.id];
        setPickedAnglesByCp((prev) => ({ ...prev, [cp.id]: nextPicked }));
        if (nextPicked.length >= cp.requiredCount) {
          setSolvedCheckpoints((prev) => ({ ...prev, [cp.id]: true }));
          setPausedCheckpointId(null);
          setHoveredHotspotId(null);
          setPickFeedbackByCp((prev) => ({ ...prev, [cp.id]: null }));
        } else {
          setPickFeedbackByCp((prev) => ({
            ...prev,
            [cp.id]: { tone: "good", text: hs.feedback },
          }));
        }
      } else {
        setTriedWrongAnglesByCp((prev) => {
          const existing = prev[cp.id] || [];
          if (existing.includes(hs.id)) return prev;
          return { ...prev, [cp.id]: [...existing, hs.id] };
        });
        setPickFeedbackByCp((prev) => ({
          ...prev,
          [cp.id]: { tone: "bad", text: hs.feedback },
        }));
      }
    },
    [pickedAnglesByCp, solvedCheckpoints],
  );

  const resetPickCheckpoint = useCallback((cpId: string) => {
    setSolvedCheckpoints((prev) => ({ ...prev, [cpId]: false }));
    setPickedAnglesByCp((prev) => ({ ...prev, [cpId]: [] }));
    setTriedWrongAnglesByCp((prev) => ({ ...prev, [cpId]: [] }));
    setPickFeedbackByCp((prev) => ({ ...prev, [cpId]: null }));
    setHoveredHotspotId(null);
    setPausedCheckpointId(cpId);
  }, []);

  const interactivePick: InteractiveAnglePickState | null = useMemo(() => {
    if (
      !activeCheckpoint ||
      activeCheckpoint.kind !== "pick-angles" ||
      !(pausedCheckpointId === activeCheckpoint.id || localTime >= checkpointAskAt)
    ) {
      return null;
    }
    return {
      checkpoint: activeCheckpoint,
      pickedCorrectIds: pickedAnglesByCp[activeCheckpoint.id] || [],
      triedWrongIds: triedWrongAnglesByCp[activeCheckpoint.id] || [],
      hoveredId: hoveredHotspotId,
      solved: Boolean(solvedCheckpoints[activeCheckpoint.id]),
      onHover: setHoveredHotspotId,
      onPick: (hs) => handlePickAngle(activeCheckpoint, hs),
    };
  }, [
    activeCheckpoint,
    pausedCheckpointId,
    localTime,
    checkpointAskAt,
    pickedAnglesByCp,
    triedWrongAnglesByCp,
    hoveredHotspotId,
    solvedCheckpoints,
    handlePickAngle,
  ]);

  const sketchState: MotionSketchState = useMemo(
    () => ({
      active: sketchMode && !interactivePick,
      tool: sketchTool,
      color: sketchColor,
      strokes: sketchStrokes,
      onToolChange: setSketchTool,
      onColorChange: setSketchColor,
      onAddStroke: (stroke) => setSketchStrokes((prev) => [...prev, stroke]),
      onEraseStrokeIds: (ids) => {
        const hitSet = new Set(ids);
        setSketchStrokes((prev) => prev.filter((s) => !hitSet.has(s.id)));
      },
      onUndo: () => setSketchStrokes((prev) => prev.slice(0, -1)),
      onClear: () => setSketchStrokes([]),
      onExit: () => setSketchMode(false),
    }),
    [sketchMode, interactivePick, sketchTool, sketchColor, sketchStrokes],
  );

  const showTryFirstCard =
    !hasStartedPlayback && !isPlaying && globalTime < 0.05 && !showCheckpointCard;

  const showStepPausePrompt =
    !showCheckpointCard &&
    pausedClipEndIdx === clipIndex &&
    clipIndex + 1 < lesson.clips.length;

  const answerRevealed =
    clipIndex === lesson.clips.length - 1 && localTime >= clip.duration - 2.6;

  const hoverChip = (key: string, display: string, isTarget = false, idx?: number) => (
    <button
      key={`${key}-${idx ?? 0}`}
      type="button"
      onClick={() => setHoverKey((prev) => (prev === key ? null : key))}
      onMouseEnter={() => setHoverKey(key)}
      onMouseLeave={() => setHoverKey(null)}
      onFocus={() => setHoverKey(key)}
      onBlur={() => setHoverKey(null)}
      className={cn(
        "mx-0.5 inline-flex items-center rounded px-1.5 py-0.5 font-semibold transition-colors",
        isTarget
          ? hoverKey === key
            ? "bg-rose-500/30 text-rose-100 ring-1 ring-rose-300"
            : "bg-rose-500/15 text-rose-300 ring-1 ring-rose-400/40 hover:bg-rose-500/25"
          : hoverKey === key
            ? "bg-sky-500/30 text-sky-100 ring-1 ring-sky-300"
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
      phaseLabel: clip.phaseLabel,
      clipTitle: clip.title,
      timestampSec: Number(globalTime.toFixed(1)),
      activeSpokenLine: clip.narration[activeNarrationIdx]?.text || "",
      activeTheorem: activeTheorem ? `${activeTheorem.zh} (${activeTheorem.en})` : null,
      revealedFormulas: revealedFormulas.map((f) => f.latex),
      carriedFacts: (clip.carryForward || []).map((s) =>
        s.kind === "segment"
          ? `segment ${s.a}${s.b}${s.label ? `=${s.label}` : ""}`
          : s.kind === "polygon"
            ? `polygon ${s.points.join("")}${s.label ? `=${s.label}` : ""}`
            : `${s.vertex}:${s.label}`,
      ),
    }),
    [lesson.questionId, clip, globalTime, activeNarrationIdx, activeTheorem, revealedFormulas],
  );

  const isSetupPhase = clip.phase === "setup";
  const [setupPhaseLabel, solvePhaseLabel] = lesson.phaseLabels ?? ["逆推", "順推"];
  const activeStemSegments =
    stemLang === "en-q-zh-exp" ? lesson.stemSegmentsEn : lesson.stemSegmentsZh;
  const compactChoices =
    lesson.choices.length === 4 &&
    lesson.choices.every((c) => c.text.replace(/[\$\\{}\s]/g, "").length <= 10);
  const latestFormula =
    revealedFormulas.length > 0 ? revealedFormulas[revealedFormulas.length - 1] : null;
  const mobilePreferTheorem = Boolean(
    activeTheorem && (!latestFormula || activeTheorem.start > latestFormula.at),
  );
  const mobileCheckpointUnsolved = Boolean(
    showCheckpointCard && activeCheckpoint && !solvedCheckpoints[activeCheckpoint.id],
  );
  const mobileCanAdvanceNext = Boolean(
    (showStepPausePrompt ||
      (showCheckpointCard && activeCheckpoint && solvedCheckpoints[activeCheckpoint.id])) &&
      clipIndex + 1 < lesson.clips.length,
  );
  const handleScrub = (nextT: number) => {
    audioRef.current?.pause();
    setIsPlaying(false);
    setSketchMode(false);
    setHasStartedPlayback(true);
    setPausedCheckpointId(null);
    setPausedClipEndIdx(null);
    globalTimeRef.current = nextT;
    setGlobalTime(nextT);
  };
  const handleMobilePrimaryAction = () => {
    if (mobileCheckpointUnsolved) return;
    if (mobileCanAdvanceNext) {
      jumpToClip(clipIndex + 1, true);
      return;
    }
    togglePlay();
  };
  const cycleSpeed = () => {
    setSpeed((prev) => {
      if (qaMode) {
        return prev === 1 ? 1.25 : prev === 1.25 ? 1.5 : prev === 1.5 ? 0.75 : 1;
      }
      return prev === 1 ? 1.25 : prev === 1.25 ? 0.75 : 1;
    });
  };

  const qaReviewedCount = useMemo(
    () => (lessons ? lessons.filter((l) => qaReviewed[l.id]).length : 0),
    [lessons, qaReviewed],
  );
  const currentLessonReviewed = Boolean(qaReviewed[lesson.id]);

  return (
    <div className="lab-wide-page lab-cinema-shell flex min-h-0 w-full flex-1 flex-col bg-slate-950 text-slate-100 lg:overflow-hidden">
      {/* ── Top Bar (~40px) ────────────────────────────────────────────────── */}
      <div
        role="region"
        aria-label="Player header"
        className="flex min-h-10 shrink-0 items-center justify-between gap-2 border-b border-slate-800 bg-slate-900 px-2.5 py-1 lg:h-10 lg:px-4 lg:py-0"
      >
        <div className="flex min-w-0 flex-1 items-center gap-2 lg:flex-initial lg:gap-2.5">
          {qaMode ? (
            <span
              data-testid="audio-qa-badge"
              className="hidden shrink-0 items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide text-slate-950 lg:inline-flex"
            >
              <Mic className="size-3" />
              審音 QA
            </span>
          ) : (
            <span className="hidden shrink-0 rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-amber-300 ring-1 ring-amber-400/35 lg:inline-flex">
              {lessons && lessons.length > 1 ? `微電影講解 · ${lessons.length} 題` : "微電影講解"}
            </span>
          )}
          {lessons && lessons.length > 1 && onSelectLesson ? (
            <LessonPicker
              lessons={lessons}
              currentLesson={lesson}
              onSelectLesson={(id) => onSelectLesson(id)}
            />
          ) : (
            <h1 className="truncate text-sm font-bold text-white">
              {lesson.code} · {lesson.title}
            </h1>
          )}
          {!qaMode ? (
            <span className="hidden items-center gap-1 rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] text-slate-300 xl:inline-flex">
              <Volume2 className="size-3 text-emerald-400" />
              粵語講解 ＋ 中英定理
            </span>
          ) : null}
        </div>

        {qaMode ? (
          <div
            data-testid="audio-qa-toolbar"
            className="flex shrink-0 items-center gap-1.5"
          >
            <button
              type="button"
              data-testid="audio-qa-replay-cue"
              onClick={replayCurrentCue}
              title="重聽當前這一句（快捷鍵 R；[ / ] 倒退或快進 2 秒）"
              className="hidden items-center gap-1 rounded-lg border border-sky-400/40 bg-sky-500/15 px-2 py-1 text-[11px] font-semibold text-sky-200 hover:bg-sky-500/25 md:inline-flex"
            >
              <RotateCcw className="size-3" />
              重聽本句 (R)
            </button>
            <button
              type="button"
              data-testid="audio-qa-flag-current"
              onClick={() => openFlagForCue()}
              title="標記當前句子的粵語發音／節奏問題（快捷鍵 M）"
              className="inline-flex items-center gap-1 rounded-lg bg-amber-400 px-2.5 py-1 text-[11px] font-extrabold text-slate-950 hover:bg-amber-300"
            >
              <Flag className="size-3" />
              <span>標記此句</span>
              <span className="hidden sm:inline">(M)</span>
            </button>
            <button
              type="button"
              data-testid="audio-qa-toggle-skip"
              onClick={() => setQaSkipPauses((v) => !v)}
              title="開啟時自動跳過互動停頓，一口氣連播全題審音"
              className={cn(
                "hidden rounded-lg border px-2 py-1 text-[11px] font-semibold transition-colors xl:inline-flex",
                qaSkipPauses
                  ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200"
                  : "border-slate-700 bg-slate-800 text-slate-400 hover:text-white",
              )}
            >
              {qaSkipPauses ? "✓ 跳過停頓" : "跳過停頓"}
            </button>
            <button
              type="button"
              data-testid="audio-qa-toggle-speech"
              onClick={() => setQaShowSpeech((v) => !v)}
              title="在每句字幕底下顯露實際送給 MiniMax 朗讀的 speech 原文"
              className={cn(
                "hidden rounded-lg border px-2 py-1 text-[11px] font-semibold transition-colors xl:inline-flex",
                qaShowSpeech
                  ? "border-amber-400/50 bg-amber-500/15 text-amber-200"
                  : "border-slate-700 bg-slate-800 text-slate-400 hover:text-white",
              )}
            >
              {qaShowSpeech ? "✓ 送讀稿" : "送讀稿"}
            </button>
            <button
              type="button"
              data-testid="audio-qa-toggle-reviewed"
              onClick={() => handleToggleReviewed(lesson.id)}
              className={cn(
                "hidden items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold transition-colors lg:inline-flex",
                currentLessonReviewed
                  ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                  : "border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-500 hover:text-white",
              )}
            >
              <CheckCircle2 className="size-3.5" />
              {currentLessonReviewed ? "本題已審" : "標記已審"}
            </button>
            {lessons && lessons.length > 1 ? (
              <button
                type="button"
                data-testid="audio-qa-next-unreviewed"
                onClick={handleJumpNextUnreviewed}
                title="直接跳去下一題未審核課堂"
                className="hidden items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2 py-1 text-[11px] font-semibold text-slate-200 hover:bg-slate-700 lg:inline-flex"
              >
                下一未審
                <SkipForward className="size-3" />
              </button>
            ) : null}
            <button
              type="button"
              data-testid="audio-qa-open-queue"
              onClick={() => setQaDrawerOpen(true)}
              className="inline-flex items-center gap-1 rounded-lg border border-amber-400/50 bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-amber-200 hover:bg-slate-700"
            >
              <List className="size-3.5" />
              <span>
                清單 ({qaEntries.length})
              </span>
              {lessons && lessons.length > 1 ? (
                <span className="hidden text-[10px] font-normal text-slate-400 sm:inline">
                  · {qaReviewedCount}/{lessons.length}
                </span>
              ) : null}
            </button>
          </div>
        ) : (
          <div className="flex shrink-0 items-center gap-1.5 lg:gap-2">
            <button
              type="button"
              data-testid="motion-sketch-toggle"
              disabled={Boolean(interactivePick && !interactivePick.solved)}
              onClick={toggleSketchMode}
              title="試試看：喺圖上自由畫輔助線草稿（開始播放時會自動收起，絕不影響動畫）"
              className={cn(
                "inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold transition-colors disabled:opacity-40 sm:gap-1.5 sm:px-2.5 sm:text-xs",
                sketchMode
                  ? "border-emerald-400 bg-emerald-500/20 text-emerald-200 shadow-sm shadow-emerald-500/10"
                  : "border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20",
              )}
            >
              <PenTool className="size-3.5" />
              <span className="sm:hidden">
                {sketchMode ? "退出" : sketchStrokes.length > 0 ? `試畫(${sketchStrokes.length})` : "試畫"}
              </span>
              <span className="hidden sm:inline">
                {sketchMode
                  ? "退出試試看"
                  : sketchStrokes.length > 0
                    ? `試試看 (${sketchStrokes.length})`
                    : "試試看"}
              </span>
            </button>

            <div className="flex items-center rounded-lg border border-slate-700 bg-slate-800/80 p-0.5 text-[11px]">
              <button
                type="button"
                data-testid="play-lang-en-q"
                onClick={() => setStemLang("en-q-zh-exp")}
                className={cn(
                  "rounded px-1.5 py-0.5 font-semibold transition-colors sm:px-2",
                  stemLang === "en-q-zh-exp" ? "bg-sky-500 text-slate-950" : "text-slate-300 hover:text-white",
                )}
              >
                <span className="sm:hidden">英</span>
                <span className="hidden sm:inline">英題粵講</span>
              </button>
              <button
                type="button"
                data-testid="play-lang-zh"
                onClick={() => setStemLang("zh-HK")}
                className={cn(
                  "rounded px-1.5 py-0.5 font-semibold transition-colors sm:px-2",
                  stemLang === "zh-HK" ? "bg-sky-500 text-slate-950" : "text-slate-300 hover:text-white",
                )}
              >
                <span className="sm:hidden">中</span>
                <span className="hidden sm:inline">全中文</span>
              </button>
            </div>
            <button
              type="button"
              data-testid="play-ask-ai-btn"
              onClick={() => {
                setIsPlaying(false);
                setAskAiOpen(true);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-indigo-400/40 bg-indigo-500/15 px-2 py-1 text-[11px] font-semibold text-indigo-200 transition-colors hover:bg-indigo-500/25 sm:gap-1.5 sm:px-2.5 sm:text-xs"
            >
              <Sparkles className="size-3.5 text-indigo-300" />
              <span className="sm:hidden">AI</span>
              <span className="hidden sm:inline">問 AI 這一步</span>
            </button>
            <Link
              href={`/lab?q=${lesson.questionId}`}
              className="hidden rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white lg:inline-flex"
            >
              圖文精講
            </Link>
          </div>
        )}
      </div>

      {/* ── Compact Question Stem & MC Bar (Collapsible on Mobile Portrait) ─── */}
      <section className="shrink-0 border-b border-slate-800/80 bg-slate-900/55 px-3 py-1.5 lg:px-4">
        <div className="flex items-start justify-between gap-2">
          <p
            className={cn(
              "min-w-0 flex-1 text-[12px] leading-snug text-slate-200 lg:text-[12.5px]",
              !mobileStemOpen && "line-clamp-1 lg:line-clamp-none",
            )}
          >
            {activeStemSegments && activeStemSegments.length > 0 ? (
              <>
                {activeStemSegments.map((seg, idx) =>
                  seg.givenKey ? (
                    hoverChip(seg.givenKey, seg.text, Boolean(seg.isTarget), idx)
                  ) : (
                    <RichMathText key={`seg-${idx}`} text={seg.text} />
                  ),
                )}
                <span className="ml-1.5 hidden text-[11px] text-slate-400 2xl:inline">
                  （懸停亮圖）
                </span>
              </>
            ) : (
              <RichMathText text={stemLang === "en-q-zh-exp" ? lesson.stemEn : lesson.stemZh} />
            )}
          </p>
          <button
            type="button"
            data-testid="mobile-stem-toggle"
            onClick={() => setMobileStemOpen((v) => !v)}
            aria-label={mobileStemOpen ? "收起題目" : "展開題目"}
            className="inline-flex shrink-0 items-center gap-0.5 rounded-md border border-slate-700/80 bg-slate-800/80 px-1.5 py-0.5 text-[10.5px] font-semibold text-slate-300 hover:text-white lg:hidden"
          >
            {mobileStemOpen ? (
              <>
                收起 <ChevronUp className="size-3" />
              </>
            ) : (
              <>
                題目 <ChevronDown className="size-3" />
              </>
            )}
          </button>
        </div>

        {lesson.choices.length > 0 ? (
          <div
            className={cn(
              "mt-1 grid lg:mt-1 lg:grid-cols-4 lg:gap-2",
              compactChoices ? "grid-cols-4 gap-1" : "grid-cols-2 gap-1.5",
              !mobileStemOpen && "hidden lg:grid",
            )}
          >
            {lesson.choices.map((ch) => {
              const isAns = answerRevealed && ch.label === lesson.answer;
              return (
                <div
                  key={ch.label}
                  className={cn(
                    "flex items-center justify-between rounded-lg border py-0.5 transition-all lg:px-2.5 lg:text-xs",
                    compactChoices ? "px-1.5 text-[11px]" : "px-2 text-xs",
                    isAns
                      ? "border-emerald-400 bg-emerald-500/20 font-bold text-emerald-200 shadow-sm shadow-emerald-500/10"
                      : "border-slate-800 bg-slate-900/80 text-slate-300",
                  )}
                >
                  <span className="truncate">
                    <strong className={cn("text-slate-100", compactChoices ? "mr-1 lg:mr-1.5" : "mr-1.5")}>
                      {ch.label}.
                    </strong>
                    <RichMathText text={ch.text} />
                  </span>
                  {isAns ? <CheckCircle2 className="size-3 shrink-0 text-emerald-400 lg:size-3.5" /> : null}
                </div>
              );
            })}
          </div>
        ) : null}
      </section>

      {/* ── Main Cinema Stage: Stacked Portrait Mobile (< lg) / Split Desktop (lg+) ── */}
      <main className="flex min-h-0 flex-1 flex-col gap-2 px-2 pt-1.5 pb-[calc(1rem+env(safe-area-inset-bottom))] lg:flex-row lg:gap-3 lg:p-2.5">
        <div className="h-[245px] w-full shrink-0 sm:h-[300px] lg:h-auto lg:min-h-0 lg:min-w-0 lg:flex-1">
          <MotionStage
            scene={scene}
            clips={lesson.clips}
            clipIndex={clipIndex}
            localTime={localTime}
            legendTargetLabel={lesson.legendTargetLabel}
            hoverSpotlight={hoverSpotlight}
            interactivePick={interactivePick}
            sketch={sketchState}
          />
        </div>

        {/* ── Mobile Portrait Fixed-Height Dock (< lg): ZERO layout shift, always above iOS Safari bar ── */}
        <section
          data-testid="mobile-fixed-dock"
          aria-label="流動版播放與對白面板"
          className="flex h-[188px] w-full shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/95 p-2.5 lg:hidden"
        >
          {/* Fixed-height Content Slot (96px): never expands or shrinks */}
          <div className="h-[96px] shrink-0 overflow-hidden">
            {showTryFirstCard ? (
              <div
                data-testid="mobile-try-first-slot"
                className="flex h-full flex-col justify-between rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-2"
              >
                <div>
                  <p className="text-[12px] font-bold text-emerald-200">
                    {sketchMode
                      ? "✍️ 草稿試畫進行中"
                      : "✏️ 開始講解前，不妨先自己試一試？"}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-300">
                    {sketchMode
                      ? "喺上圖畫好輔助線，按「開始聽講解」自動收起草稿"
                      : "點上方彩色條件可亮圖，先試畫再聽拆解更通透"}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    data-testid="mobile-try-first-sketch-btn"
                    onClick={toggleSketchMode}
                    className={cn(
                      "inline-flex items-center justify-center gap-1 rounded-lg border px-2 py-1.5 text-[11.5px] font-bold transition-colors",
                      sketchMode
                        ? "border-slate-600 bg-slate-800 text-slate-200"
                        : "border-emerald-400/70 bg-emerald-400 text-slate-950",
                    )}
                  >
                    <PenTool className="size-3.5" />
                    {sketchMode ? "收起草稿" : "先試畫兩筆"}
                  </button>
                  <button
                    type="button"
                    data-testid="mobile-try-first-play-btn"
                    onClick={togglePlay}
                    className="inline-flex items-center justify-center gap-1 rounded-lg bg-amber-400 px-2 py-1.5 text-[11.5px] font-extrabold text-slate-950"
                  >
                    <Play className="size-3.5 fill-current" />
                    {sketchMode ? "開始聽講解" : "直接聽講解"}
                  </button>
                </div>
              </div>
            ) : showCheckpointCard && activeCheckpoint ? (
              <div
                data-testid="mobile-checkpoint-slot"
                className="flex h-full flex-col justify-between overflow-y-auto rounded-xl border border-amber-400/40 bg-amber-500/10 px-2.5 py-1.5"
              >
                <p className="line-clamp-2 text-[11.5px] leading-snug font-bold text-amber-200">
                  ⏸️ 停一停：{activeCheckpoint.prompt}
                </p>
                {solvedCheckpoints[activeCheckpoint.id] ? (
                  <p className="line-clamp-2 rounded-md border border-emerald-400/40 bg-emerald-500/15 px-2 py-1 text-[11px] font-semibold text-emerald-200">
                    ✓ {activeCheckpoint.solvedSummary}
                  </p>
                ) : activeCheckpoint.kind === "pick-angles" ? (
                  (() => {
                    const pickedIds = pickedAnglesByCp[activeCheckpoint.id] || [];
                    const pickedHotspots = pickedIds
                      .map((id) => activeCheckpoint.hotspots.find((h) => h.id === id))
                      .filter(Boolean);
                    const fb = pickFeedbackByCp[activeCheckpoint.id];
                    return (
                      <div className="space-y-1">
                        <div className="grid grid-cols-2 gap-1.5">
                          {Array.from({ length: activeCheckpoint.requiredCount }).map((_, slotIdx) => {
                            const filled = pickedHotspots[slotIdx];
                            return (
                              <div
                                key={slotIdx}
                                className={cn(
                                  "flex items-center justify-center rounded-md border px-1.5 py-1 text-[11px] font-bold",
                                  filled
                                    ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-200"
                                    : "border-dashed border-amber-400/45 bg-slate-950/60 text-amber-200/80",
                                )}
                              >
                                {filled ? `✓ ${filled.label}` : `👆 點上圖第 ${slotIdx + 1} 隻角`}
                              </div>
                            );
                          })}
                        </div>
                        {fb ? (
                          <p
                            className={cn(
                              "line-clamp-1 text-[10.5px] font-medium",
                              fb.tone === "good" ? "text-emerald-200" : "text-rose-200",
                            )}
                          >
                            {fb.text}
                          </p>
                        ) : null}
                      </div>
                    );
                  })()
                ) : (
                  <div className="flex flex-wrap gap-1">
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
                            "rounded-md border px-2 py-0.5 text-[11px] font-semibold",
                            pickedWrong
                              ? "border-rose-400 bg-rose-500/20 text-rose-200"
                              : "border-slate-700 bg-slate-900 text-slate-200",
                          )}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              /* Option B: 2-line active Cantonese subtitle + fixed 1-line synced formula/theorem strip */
              <div className="flex h-full flex-col justify-between gap-1.5">
                <div
                  data-testid="mobile-active-subtitle"
                  className={cn(
                    "flex flex-1 items-center rounded-xl border border-slate-800/90 bg-slate-950/65 px-2.5 py-1.5",
                    isSetupPhase ? "border-l-[3px] border-l-amber-400" : "border-l-[3px] border-l-purple-400",
                  )}
                >
                  <p className="line-clamp-2 text-[12.5px] leading-[1.38] font-medium text-slate-100">
                    <span
                      className={cn(
                        "mr-1.5 inline-block rounded px-1 py-0.5 align-middle text-[9.5px] font-extrabold",
                        isSetupPhase
                          ? "bg-amber-400/20 text-amber-300"
                          : "bg-purple-400/20 text-purple-300",
                      )}
                    >
                      {clip.phaseLabel}
                    </span>
                    {clip.narration[activeNarrationIdx]?.text || clip.title}
                  </p>
                </div>

                {/* Fixed 1-line synced Formula OR Theorem strip (28px, never expands) */}
                <div
                  data-testid="mobile-formula-strip"
                  className="flex h-[28px] shrink-0 items-center justify-between gap-2 overflow-hidden rounded-lg border border-slate-800 bg-slate-950/90 px-2.5 text-[11.5px]"
                  style={
                    mobilePreferTheorem && activeTheorem
                      ? {
                          borderLeftWidth: "3px",
                          borderLeftColor: MOTION_PALETTE[activeTheorem.tone].stroke,
                        }
                      : undefined
                  }
                >
                  {mobilePreferTheorem && activeTheorem ? (
                    <p className="min-w-0 truncate">
                      <span
                        className="font-bold"
                        style={{ color: MOTION_PALETTE[activeTheorem.tone].stroke }}
                      >
                        {activeTheorem.zh}
                      </span>
                      <span className="ml-1.5 font-mono text-[10.5px] text-slate-300">
                        · {activeTheorem.en}
                      </span>
                    </p>
                  ) : latestFormula ? (
                    <div className="flex min-w-0 items-baseline gap-1.5 truncate text-white">
                      <span className="shrink-0 text-[12px]">
                        <RichMathText text={`$${latestFormula.latex}$`} />
                      </span>
                      {latestFormula.reasonZh ? (
                        <span className="truncate text-[10.5px] font-medium text-sky-300">
                          · {latestFormula.reasonZh}
                        </span>
                      ) : null}
                    </div>
                  ) : (
                    <p className="truncate text-[11px] text-slate-400">
                      {clip.title}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Fixed Bottom Timeline + Single-Row Controls (never moves) */}
          <div className="shrink-0 space-y-1.5">
            {/* Two-tone Scrubber (Amber 逆推 | Violet 順推) */}
            <div className="space-y-0.5">
              <div className="flex items-center justify-between text-[10px] font-semibold">
                <div className="flex items-center gap-2">
                  <span className="text-amber-300">● {setupPhaseLabel}</span>
                  <span className="text-purple-300">● {solvePhaseLabel}</span>
                </div>
                <span className="font-mono text-slate-300">
                  {`${Math.floor(globalTime / 60)}:${String(Math.floor(globalTime % 60)).padStart(2, "0")}`} /{" "}
                  {`${Math.floor(totalDuration / 60)}:${String(Math.floor(totalDuration % 60)).padStart(2, "0")}`}
                </span>
              </div>
              <div className="relative flex items-center">
                <div className="pointer-events-none absolute inset-x-0 h-1.5 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="absolute inset-y-0 left-0 bg-amber-500/35"
                    style={{ width: `${setupEndPct}%` }}
                  />
                  <div
                    className="absolute inset-y-0 right-0 bg-purple-500/35"
                    style={{ width: `${100 - setupEndPct}%` }}
                  />
                  <div
                    className="absolute inset-y-0 w-[2px] bg-white/70"
                    style={{ left: `${setupEndPct}%` }}
                  />
                </div>
                <input
                  type="range"
                  aria-label="Mobile timeline scrubber"
                  min={0}
                  max={totalDuration}
                  step={0.05}
                  value={globalTime}
                  onChange={(e) => handleScrub(Number(e.target.value))}
                  className={cn(
                    "relative z-10 h-3 w-full cursor-pointer appearance-none bg-transparent",
                    isSetupPhase ? "accent-amber-400" : "accent-purple-400",
                  )}
                />
              </div>
            </div>

            {/* Minimal Single-Row Bar: Smart Continue/Pause + Mute + Speed Cycle + Chapters/Notes Drawer */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                data-testid="mobile-play-toggle"
                disabled={mobileCheckpointUnsolved}
                onClick={handleMobilePrimaryAction}
                className={cn(
                  "inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-extrabold transition-colors disabled:opacity-55",
                  mobileCanAdvanceNext
                    ? "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
                    : isSetupPhase
                      ? "bg-amber-400 text-slate-950 hover:bg-amber-300"
                      : "bg-purple-400 text-slate-950 hover:bg-purple-300",
                )}
              >
                {mobileCheckpointUnsolved ? (
                  <>👆 請先點上圖作答</>
                ) : isPlaying ? (
                  <>
                    <Pause className="size-3.5 fill-current" /> 暫停
                  </>
                ) : mobileCanAdvanceNext ? (
                  <>
                    <SkipForward className="size-3.5" /> 繼續下一段
                  </>
                ) : globalTime >= totalDuration - 0.1 ? (
                  <>
                    <RotateCcw className="size-3.5" /> 重播全題
                  </>
                ) : globalTime > 0.05 ? (
                  <>
                    <Play className="size-3.5 fill-current" /> 繼續
                  </>
                ) : (
                  <>
                    <Play className="size-3.5 fill-current" /> 開始講解
                  </>
                )}
              </button>

              <button
                type="button"
                data-testid="mobile-mute-toggle"
                onClick={() => setIsMuted((m) => !m)}
                aria-label={isMuted ? "開啟配音" : "靜音"}
                className={cn(
                  "inline-flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                  isMuted
                    ? "border-slate-700 bg-slate-950 text-slate-400"
                    : "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
                )}
              >
                {isMuted ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
              </button>

              <button
                type="button"
                data-testid="mobile-speed-cycle"
                onClick={cycleSpeed}
                aria-label="切換倍速"
                className="inline-flex h-8 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-950 px-2 font-mono text-[11px] font-bold text-slate-200 hover:bg-slate-800"
              >
                {speed}x
              </button>

              <button
                type="button"
                data-testid="mobile-sheet-toggle"
                onClick={() => setMobileSheetOpen(true)}
                className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 text-[11px] font-semibold text-slate-200 hover:bg-slate-700"
              >
                <List className="size-3.5 text-amber-300" />
                分段/筆記
              </button>
            </div>
          </div>
        </section>

        {/* ── Desktop Integrated Right Sidebar (lg+): 100% Unchanged Full Console ── */}
        <aside
          data-testid="motion-companion-panel"
          className="hidden w-[392px] shrink-0 flex-col justify-between gap-1.5 overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900/92 p-2.5 lg:flex"
        >
          {/* Top Section: 逆推 / 順推 Stepper + Script + Formulas */}
          <div className="space-y-1.5">
            {/* Color-coded 逆推 / 順推 step bar */}
            <div
              data-testid="motion-phase-stepper"
              className="flex items-center justify-between gap-1.5 rounded-xl border border-slate-800 bg-slate-950/75 p-1"
            >
              {/* 逆推 Group (Amber) */}
              <div className="flex items-center gap-1 rounded-lg bg-amber-500/10 px-1.5 py-0.5 ring-1 ring-amber-400/25">
                <span className="mr-0.5 text-[10.5px] font-bold text-amber-300">{setupPhaseLabel}</span>
                {setupEntries.map((item) => {
                  const active = item.idx === clipIndex;
                  const passed = item.idx < clipIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-testid={`motion-clip-pill-${item.idx + 1}`}
                      onClick={() => jumpToClip(item.idx)}
                      className={cn(
                        "flex size-6 items-center justify-center rounded-md text-[11px] font-extrabold transition-all",
                        active
                          ? "bg-amber-400 text-slate-950 shadow-sm shadow-amber-400/30"
                          : passed
                            ? "bg-amber-500/25 text-amber-200 hover:bg-amber-500/35"
                            : "bg-slate-800/90 text-slate-400 hover:bg-slate-700 hover:text-amber-200",
                      )}
                    >
                      {item.localNo}
                    </button>
                  );
                })}
              </div>

              <span className="text-[10px] font-bold text-slate-600">➔</span>

              {/* 順推 Group (Violet) */}
              <div className="flex items-center gap-1 rounded-lg bg-purple-500/10 px-1.5 py-0.5 ring-1 ring-purple-400/25">
                <span className="mr-0.5 text-[10.5px] font-bold text-purple-300">{solvePhaseLabel}</span>
                {solveEntries.map((item) => {
                  const active = item.idx === clipIndex;
                  const passed = item.idx < clipIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-testid={`motion-clip-pill-${item.idx + 1}`}
                      onClick={() => jumpToClip(item.idx)}
                      className={cn(
                        "flex size-6 items-center justify-center rounded-md text-[11px] font-extrabold transition-all",
                        active
                          ? "bg-purple-400 text-slate-950 shadow-sm shadow-purple-400/30"
                          : passed
                            ? "bg-purple-500/25 text-purple-200 hover:bg-purple-500/35"
                            : "bg-slate-800/90 text-slate-400 hover:bg-slate-700 hover:text-purple-200",
                      )}
                    >
                      {item.localNo}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clip Title + Replay Clip (spoiler-free warm-up header before playback starts) */}
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-1">
              <div className="min-w-0">
                <span
                  className={cn(
                    "inline-block rounded px-1.5 py-0.5 text-[10px] font-bold",
                    showTryFirstCard
                      ? "bg-emerald-500/20 text-emerald-300"
                      : isSetupPhase
                        ? "bg-amber-500/20 text-amber-300"
                        : "bg-purple-500/20 text-purple-300",
                  )}
                >
                  {showTryFirstCard ? "開始前先試做" : clip.phaseLabel}
                </span>
                <h2 className="mt-0.5 truncate text-[13px] font-bold text-white">
                  {showTryFirstCard ? "先睇題目同左圖，試下自己找突破口" : clip.title}
                </h2>
              </div>
              {!showTryFirstCard ? (
                <button
                  type="button"
                  onClick={replayCurrentClip}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2 py-1 text-[11px] font-semibold text-slate-200 hover:bg-slate-700"
                  title="重播呢一段"
                >
                  <RotateCcw className="size-3" />
                  重播本段
                </button>
              ) : null}
            </div>

            {/* Pre-play Warm-up Card OR Live Cantonese Teacher Script */}
            {showTryFirstCard ? (
              <div
                data-testid="motion-try-first-card"
                className="space-y-2.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-3"
              >
                <div className="space-y-1">
                  <p className="text-[13px] font-bold text-emerald-200">
                    {sketchMode
                      ? "✍️ 草稿試畫進行中"
                      : "✏️ 開始講解前，不妨先自己試一試？"}
                  </p>
                  <p className="text-[12px] leading-relaxed text-slate-200">
                    {sketchMode
                      ? "可以直接喺左圖連輔助線（直線會自動吸附頂點）或自由標記角度。諗好隨時按下面「開始播放講解」，你嘅草稿會自動收起，完全唔會遮住動畫！"
                      : "先滑鼠掃過上方彩色條件睇清已知，再用「試試看」喺左圖畫兩筆輔助線。就算卡住都冇緊要，自己動過腦再聽講解會通透得多！"}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    data-testid="try-first-sketch-btn"
                    onClick={toggleSketchMode}
                    className={cn(
                      "inline-flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-bold transition-colors",
                      sketchMode
                        ? "border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700"
                        : "border-emerald-400/70 bg-emerald-400 text-slate-950 hover:bg-emerald-300",
                    )}
                  >
                    <PenTool className="size-3.5" />
                    {sketchMode ? "收起草稿工具" : "先試畫兩筆"}
                  </button>
                  <button
                    type="button"
                    data-testid="try-first-play-btn"
                    onClick={togglePlay}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-400 px-2.5 py-2 text-xs font-extrabold text-slate-950 transition-colors hover:bg-amber-300"
                  >
                    <Play className="size-3.5 fill-current" />
                    {sketchMode ? "開始聽講解" : "直接聽講解"}
                  </button>
                </div>

                {sketchStrokes.length > 0 ? (
                  <p className="text-[11px] text-emerald-200/85">
                    ✓ 已保留 {sketchStrokes.length} 筆草稿；開始播放講解時會自動隱藏草稿層，保持動畫畫面乾淨。
                  </p>
                ) : null}
              </div>
            ) : (
              <div className="space-y-0.5">
                {!showCheckpointCard ? (
                  <p className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                    老師粵語講解字幕（點擊句子跳轉）
                  </p>
                ) : null}
                <div className="space-y-0.5 rounded-xl border border-slate-800/90 bg-slate-950/60 p-1.5">
                  {clip.narration.map((cue, idx) => {
                    if (showCheckpointCard && idx !== activeNarrationIdx) return null;
                    const isCurrent = idx === activeNarrationIdx;
                    const isPast = idx < activeNarrationIdx;
                    const isFlagged = qaMode && qaFlaggedCueIds.has(cue.id);
                    const handleCueJump = () => {
                      const base = clipRanges[clipIndex]?.start ?? 0;
                      const nextLocal = cue.at + 0.02;
                      const nextGlobal = base + nextLocal;
                      setSketchMode(false);
                      setHasStartedPlayback(true);
                      setPausedClipEndIdx(null);
                      globalTimeRef.current = nextGlobal;
                      setGlobalTime(nextGlobal);
                      if (isPlaying || qaMode) {
                        setIsPlaying(true);
                        startAudioAt(clipIndex, nextLocal);
                      }
                    };
                    if (!qaMode) {
                      return (
                        <p
                          key={cue.id}
                          onClick={handleCueJump}
                          className={cn(
                            "cursor-pointer rounded-md px-2 py-0.5 text-[12px] leading-[1.32] transition-all",
                            isCurrent
                              ? isSetupPhase
                                ? "border-l-2 border-amber-400 bg-amber-400/10 font-medium text-amber-100"
                                : "border-l-2 border-purple-400 bg-purple-400/12 font-medium text-purple-100"
                              : isPast
                                ? "text-slate-400 hover:text-slate-200"
                                : "text-slate-600 hover:text-slate-400",
                          )}
                        >
                          {cue.text}
                        </p>
                      );
                    }
                    const effectiveSpeech = resolveEffectiveCueSpeech(cue);
                    return (
                      <div
                        key={cue.id}
                        className={cn(
                          "group flex items-start gap-1.5 rounded-md px-2 py-1 transition-all",
                          isCurrent
                            ? isSetupPhase
                              ? "border-l-2 border-amber-400 bg-amber-400/10 text-amber-100"
                              : "border-l-2 border-purple-400 bg-purple-400/12 text-purple-100"
                            : isPast
                              ? "text-slate-300 hover:bg-slate-900/70"
                              : "text-slate-500 hover:bg-slate-900/70 hover:text-slate-300",
                        )}
                      >
                        <button
                          type="button"
                          onClick={handleCueJump}
                          className="min-w-0 flex-1 text-left"
                        >
                          <span className="block text-[12px] leading-[1.32] font-medium">
                            {cue.text}
                            {isFlagged ? (
                              <span className="ml-1.5 inline-block rounded bg-rose-500/25 px-1 py-0.2 text-[9.5px] font-bold text-rose-200">
                                已標記
                              </span>
                            ) : null}
                          </span>
                          {qaShowSpeech ? (
                            <span
                              data-testid={`qa-cue-speech-${cue.id}`}
                              className="mt-0.5 block font-mono text-[10px] leading-snug text-amber-300/80"
                            >
                              TTS{cue.speech ? "*" : ""}: {effectiveSpeech}
                            </span>
                          ) : null}
                        </button>
                        <button
                          type="button"
                          data-testid={`qa-flag-cue-${cue.id}`}
                          onClick={() => openFlagForCue(idx)}
                          title="標記呢一句粵語配音"
                          className={cn(
                            "mt-0.5 shrink-0 rounded p-1 transition-colors",
                            isFlagged
                              ? "bg-rose-500/20 text-rose-300 hover:bg-rose-500/35"
                              : "text-slate-500 hover:bg-amber-400/20 hover:text-amber-300",
                          )}
                        >
                          <Flag className="size-3" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Revealed KaTeX Formula Lines */}
            {revealedFormulas.length > 0 ? (
              <div className="space-y-0.5">
                {!showCheckpointCard ? (
                  <p className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                    關鍵算式與依據
                  </p>
                ) : null}
                <div className="space-y-1">
                  {(showCheckpointCard ? revealedFormulas.slice(-1) : revealedFormulas).map((f) => (
                    <div
                      key={f.id}
                      className="rounded-xl border border-slate-800 bg-slate-950/85 px-2.5 py-1"
                    >
                      <div className="text-[13.5px] text-white">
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
                    <div className="flex items-center justify-between gap-2">
                      {clipIndex + 1 < lesson.clips.length ? (
                        <button
                          type="button"
                          onClick={() => jumpToClip(clipIndex + 1, true)}
                          className="inline-flex items-center gap-1 rounded-md bg-emerald-500 px-2.5 py-1 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                        >
                          <Play className="size-3 fill-current" />
                          繼續播放 {lesson.clips[clipIndex + 1].phaseLabel}
                        </button>
                      ) : null}
                      {activeCheckpoint.kind === "pick-angles" ? (
                        <button
                          type="button"
                          onClick={() => resetPickCheckpoint(activeCheckpoint.id)}
                          className="text-[11px] font-medium text-emerald-300/80 underline-offset-2 hover:text-emerald-200 hover:underline"
                        >
                          再試一次
                        </button>
                      ) : null}
                    </div>
                  </div>
                ) : activeCheckpoint.kind === "pick-angles" ? (
                  (() => {
                    const pickedIds = pickedAnglesByCp[activeCheckpoint.id] || [];
                    const pickedHotspots = pickedIds
                      .map((id) => activeCheckpoint.hotspots.find((h) => h.id === id))
                      .filter(Boolean);
                    const hoveredHs = activeCheckpoint.hotspots.find(
                      (h) => h.id === hoveredHotspotId,
                    );
                    const fb = pickFeedbackByCp[activeCheckpoint.id];
                    return (
                      <div className="space-y-1.5">
                        <div className="grid grid-cols-2 gap-1.5">
                          {Array.from({ length: activeCheckpoint.requiredCount }).map((_, slotIdx) => {
                            const filled = pickedHotspots[slotIdx];
                            return (
                              <div
                                key={slotIdx}
                                data-testid={`pick-slot-${slotIdx + 1}`}
                                className={cn(
                                  "flex items-center justify-center rounded-lg border px-2 py-1.5 text-xs font-bold transition-all",
                                  filled
                                    ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-200"
                                    : "border-dashed border-amber-400/45 bg-slate-950/60 text-amber-200/75",
                                )}
                              >
                                {filled ? `✓ ${filled.label}` : `👆 點左圖第 ${slotIdx + 1} 隻角`}
                              </div>
                            );
                          })}
                        </div>

                        <div className="flex items-center justify-between rounded-md bg-slate-950/70 px-2 py-1 text-[11px] text-slate-300">
                          <span>滑鼠移過左圖虛線角即會顯示角名</span>
                          <span
                            data-testid="pick-hover-readout"
                            className={cn(
                              "font-mono font-bold",
                              hoveredHs ? "text-amber-300" : "text-slate-500",
                            )}
                          >
                            {hoveredHs ? hoveredHs.label : "—"}
                          </span>
                        </div>

                        {fb ? (
                          <p
                            data-testid="pick-feedback"
                            className={cn(
                              "rounded-md px-2 py-1 text-[11px] leading-snug font-medium",
                              fb.tone === "good"
                                ? "border border-emerald-400/35 bg-emerald-500/15 text-emerald-200"
                                : "border border-rose-400/35 bg-rose-500/15 text-rose-200",
                            )}
                          >
                            {fb.text}
                          </p>
                        ) : null}
                      </div>
                    );
                  })()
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

            {/* Step-by-Step Mode Pause Prompt */}
            {showStepPausePrompt ? (
              <div
                data-testid="motion-step-pause-banner"
                className="flex items-center justify-between gap-2 rounded-xl border border-sky-400/40 bg-sky-500/10 px-2.5 py-2"
              >
                <span className="text-[11.5px] font-medium text-sky-200">
                  ⏸️ 逐段停頓：消化完再繼續下一段
                </span>
                <button
                  type="button"
                  onClick={() => jumpToClip(clipIndex + 1, true)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-sky-400 px-2.5 py-1 text-[11px] font-extrabold text-slate-950 hover:bg-sky-300"
                >
                  <SkipForward className="size-3" />
                  {lesson.clips[clipIndex + 1].phaseLabel}
                </button>
              </div>
            ) : null}
          </div>

          {/* ── Docked Playback Deck Inside Right Card ── */}
          <div
            data-testid="motion-right-timeline"
            className="space-y-1.5 rounded-xl border border-slate-800 bg-slate-950/90 p-2"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10.5px] font-semibold">
                <div className="flex items-center gap-2">
                  <span className="text-amber-300">● {setupPhaseLabel}</span>
                  <span className="text-purple-300">● {solvePhaseLabel}</span>
                </div>
                <span className="font-mono text-slate-300">
                  {`${Math.floor(globalTime / 60)}:${String(Math.floor(globalTime % 60)).padStart(2, "0")}`} /{" "}
                  {`${Math.floor(totalDuration / 60)}:${String(Math.floor(totalDuration % 60)).padStart(2, "0")}`}
                </span>
              </div>
              <div className="relative flex items-center">
                <div className="pointer-events-none absolute inset-x-0 h-1.5 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="absolute inset-y-0 left-0 bg-amber-500/35"
                    style={{ width: `${setupEndPct}%` }}
                  />
                  <div
                    className="absolute inset-y-0 right-0 bg-purple-500/35"
                    style={{ width: `${100 - setupEndPct}%` }}
                  />
                  <div
                    className="absolute inset-y-0 w-[2px] bg-white/70"
                    style={{ left: `${setupEndPct}%` }}
                  />
                </div>
                <input
                  type="range"
                  aria-label="Timeline scrubber"
                  min={0}
                  max={totalDuration}
                  step={0.05}
                  value={globalTime}
                  onChange={(e) => handleScrub(Number(e.target.value))}
                  className={cn(
                    "relative z-10 h-3 w-full cursor-pointer appearance-none bg-transparent",
                    isSetupPhase ? "accent-amber-400" : "accent-purple-400",
                  )}
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-1">
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  data-testid="motion-play-toggle"
                  onClick={togglePlay}
                  className={cn(
                    "inline-flex h-8 shrink-0 items-center justify-center gap-1 rounded-lg px-2.5 text-xs font-extrabold text-slate-950 transition-colors",
                    isSetupPhase
                      ? "bg-amber-400 hover:bg-amber-300"
                      : "bg-purple-400 hover:bg-purple-300",
                  )}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="size-3.5 fill-current" /> 暫停
                    </>
                  ) : showStepPausePrompt ? (
                    <>
                      <SkipForward className="size-3.5" /> 下一段
                    </>
                  ) : (
                    <>
                      <Play className="size-3.5 fill-current" />{" "}
                      {globalTime >= totalDuration - 0.1 ? "重播" : "播放"}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  data-testid="motion-mute-toggle"
                  onClick={() => setIsMuted((m) => !m)}
                  title={isMuted ? "開啟粵語老師配音" : "靜音（只看動畫與字幕）"}
                  aria-label={isMuted ? "開啟配音" : "靜音"}
                  className={cn(
                    "inline-flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                    isMuted
                      ? "border-slate-700 bg-slate-900 text-slate-400 hover:text-slate-200"
                      : "border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25",
                  )}
                >
                  {isMuted ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
                </button>
              </div>

              <div
                className="flex shrink-0 items-center rounded-lg border border-slate-700 bg-slate-900 p-0.5 text-[10.5px]"
                title="連播：自動播放全部片段；逐段停：每段結束自動停頓方便消化"
              >
                <button
                  type="button"
                  data-testid="play-mode-continuous"
                  onClick={() => {
                    setPlayMode("continuous");
                    setPausedClipEndIdx(null);
                  }}
                  className={cn(
                    "rounded px-1.5 py-0.5 font-semibold transition-colors",
                    playMode === "continuous"
                      ? "bg-slate-600 text-white"
                      : "text-slate-400 hover:text-slate-200",
                  )}
                >
                  連播
                </button>
                <button
                  type="button"
                  data-testid="play-mode-step"
                  onClick={() => setPlayMode("step")}
                  className={cn(
                    "rounded px-1.5 py-0.5 font-semibold transition-colors",
                    playMode === "step"
                      ? "bg-sky-500 text-slate-950"
                      : "text-slate-400 hover:text-slate-200",
                  )}
                >
                  逐段停
                </button>
              </div>

              <div className="flex shrink-0 items-center rounded-lg border border-slate-700 bg-slate-900 p-0.5 text-[10.5px]">
                {(qaMode ? ([0.75, 1, 1.25, 1.5] as const) : ([0.75, 1, 1.25] as const)).map((s) => (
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
          </div>
        </aside>
      </main>

      {/* Singular master audio track + next-clip preloader (mounted for both desktop & mobile) */}
      <audio ref={audioRef} preload="auto" className="hidden" />
      {lesson.clips[clipIndex + 1]?.audioSrc ? (
        <audio
          key={lesson.clips[clipIndex + 1].audioSrc}
          src={lesson.clips[clipIndex + 1].audioSrc}
          preload="auto"
          className="hidden"
        />
      ) : null}

      {/* ── Mobile Chapters, Playback Mode & Full Notes Bottom Sheet (< lg) ── */}
      {mobileSheetOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="分段與講解筆記"
          data-testid="mobile-notes-sheet"
          className="fixed inset-0 z-50 flex items-end bg-black/70 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileSheetOpen(false)}
        >
          <div
            className="flex max-h-[82dvh] w-full flex-col overflow-hidden rounded-t-2xl border-t border-slate-700 bg-slate-900 text-slate-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/75 px-4 py-3">
              <div className="flex items-center gap-2">
                <List className="size-4 text-amber-300" />
                <h3 className="text-sm font-bold text-white">分段跳轉 · 完整字幕與算式</h3>
              </div>
              <button
                type="button"
                data-testid="mobile-sheet-close"
                onClick={() => setMobileSheetOpen(false)}
                aria-label="關閉"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-3.5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
              {/* Phase Stepper + Play Mode */}
              <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/70 p-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 rounded-lg bg-amber-500/10 px-1.5 py-0.5 ring-1 ring-amber-400/25">
                    <span className="mr-0.5 text-[10.5px] font-bold text-amber-300">{setupPhaseLabel}</span>
                    {setupEntries.map((item) => {
                      const active = item.idx === clipIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          data-testid={`mobile-clip-pill-${item.idx + 1}`}
                          onClick={() => {
                            jumpToClip(item.idx);
                            setMobileSheetOpen(false);
                          }}
                          className={cn(
                            "flex size-7 items-center justify-center rounded-md text-xs font-extrabold",
                            active
                              ? "bg-amber-400 text-slate-950"
                              : "bg-slate-800 text-slate-300 hover:bg-slate-700",
                          )}
                        >
                          {item.localNo}
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-xs text-slate-600">➔</span>
                  <div className="flex items-center gap-1 rounded-lg bg-purple-500/10 px-1.5 py-0.5 ring-1 ring-purple-400/25">
                    <span className="mr-0.5 text-[10.5px] font-bold text-purple-300">{solvePhaseLabel}</span>
                    {solveEntries.map((item) => {
                      const active = item.idx === clipIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          data-testid={`mobile-clip-pill-${item.idx + 1}`}
                          onClick={() => {
                            jumpToClip(item.idx);
                            setMobileSheetOpen(false);
                          }}
                          className={cn(
                            "flex size-7 items-center justify-center rounded-md text-xs font-extrabold",
                            active
                              ? "bg-purple-400 text-slate-950"
                              : "bg-slate-800 text-slate-300 hover:bg-slate-700",
                          )}
                        >
                          {item.localNo}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <div className="flex items-center rounded-lg border border-slate-700 bg-slate-900 p-0.5 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setPlayMode("continuous");
                        setPausedClipEndIdx(null);
                      }}
                      className={cn(
                        "rounded px-2.5 py-1 font-semibold",
                        playMode === "continuous" ? "bg-slate-600 text-white" : "text-slate-400",
                      )}
                    >
                      連播
                    </button>
                    <button
                      type="button"
                      onClick={() => setPlayMode("step")}
                      className={cn(
                        "rounded px-2.5 py-1 font-semibold",
                        playMode === "step" ? "bg-sky-500 text-slate-950" : "text-slate-400",
                      )}
                    >
                      逐段停
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      replayCurrentClip();
                      setMobileSheetOpen(false);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-200"
                  >
                    <RotateCcw className="size-3.5" />
                    重播本段
                  </button>
                </div>
              </div>

              {/* Full Transcript for Current Clip */}
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  {clip.phaseLabel} · {clip.title}（點擊句子跳轉）
                </p>
                <div className="space-y-1 rounded-xl border border-slate-800 bg-slate-950/60 p-2">
                  {clip.narration.map((cue, idx) => {
                    const isCurrent = idx === activeNarrationIdx;
                    return (
                      <p
                        key={cue.id}
                        onClick={() => {
                          const base = clipRanges[clipIndex]?.start ?? 0;
                          const nextLocal = cue.at + 0.02;
                          const nextGlobal = base + nextLocal;
                          setSketchMode(false);
                          setHasStartedPlayback(true);
                          setPausedClipEndIdx(null);
                          globalTimeRef.current = nextGlobal;
                          setGlobalTime(nextGlobal);
                          if (isPlaying) startAudioAt(clipIndex, nextLocal);
                          setMobileSheetOpen(false);
                        }}
                        className={cn(
                          "cursor-pointer rounded-md px-2 py-1 text-xs leading-relaxed",
                          isCurrent
                            ? isSetupPhase
                              ? "border-l-2 border-amber-400 bg-amber-400/12 font-medium text-amber-100"
                              : "border-l-2 border-purple-400 bg-purple-400/15 font-medium text-purple-100"
                            : "text-slate-300 hover:bg-slate-800/70",
                        )}
                      >
                        {cue.text}
                      </p>
                    );
                  })}
                </div>
              </div>

              {/* All Revealed Formulas in Current Clip */}
              {revealedFormulas.length > 0 ? (
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    本段算式與依據
                  </p>
                  <div className="space-y-1.5">
                    {revealedFormulas.map((f) => (
                      <div
                        key={f.id}
                        className="rounded-xl border border-slate-800 bg-slate-950/85 px-3 py-2"
                      >
                        <div className="text-sm text-white">
                          <RichMathText text={`$${f.latex}$`} />
                        </div>
                        {f.reasonZh || f.reasonEn ? (
                          <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5 text-[11px] font-medium">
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
            </div>
          </div>
        </div>
      ) : null}

      {/* ── Contextual Ask-AI Preview Modal (Step 3 Gemini API Context Demo) ──── */}
      {askAiOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-indigo-400" />
                <h3 className="text-sm font-bold text-white">
                  針對 {clip.phaseLabel}（{globalTime.toFixed(1)}s）問 AI（Gemini Context 預覽）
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

      {qaMode ? (
        <>
          <AudioQaFlagModal
            target={qaFlagTarget}
            onClose={() => setQaFlagTarget(null)}
            onReplayCue={() => {
              if (!qaFlagTarget) return;
              replayCueAt(qaFlagTarget.clipIndex - 1, qaFlagTarget.cueAt);
            }}
            onSave={handleSaveQaFlag}
          />
          <AudioQaQueueDrawer
            open={qaDrawerOpen}
            onClose={() => setQaDrawerOpen(false)}
            lessons={lessons ?? [lesson]}
            currentLessonId={lesson.id}
            entries={qaEntries}
            reviewedMap={qaReviewed}
            onDeleteEntry={handleDeleteQaEntry}
            onClearEntries={handleClearQaEntries}
            onToggleReviewed={handleToggleReviewed}
            onJumpToLesson={handleJumpFromQaDrawer}
          />
        </>
      ) : null}
    </div>
  );
}
