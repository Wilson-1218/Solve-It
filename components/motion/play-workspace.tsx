"use client";

import { Suspense, useCallback, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { MotionPlayer } from "@/components/motion/motion-player";
import { DEFAULT_MOTION_LESSON_ID } from "@/lib/motion/registry";
import type { MotionLesson } from "@/lib/motion/types";

type PlayWorkspaceProps = {
  lessons: readonly MotionLesson[];
};

function PlayWorkspaceInner({ lessons }: PlayWorkspaceProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const queryId = searchParams.get("q");
  const qaMode = searchParams.get("qa") === "1";
  const queryTimeRaw = searchParams.get("t");
  const initialGlobalTime = useMemo(() => {
    if (!queryTimeRaw) return 0;
    const parsed = Number(queryTimeRaw);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }, [queryTimeRaw]);

  const [selectedId, setSelectedId] = useState<string>(
    queryId || DEFAULT_MOTION_LESSON_ID,
  );

  const activeLesson = useMemo(() => {
    const id = queryId || selectedId;
    return (
      lessons.find((item) => item.id === id || item.questionId === id) ||
      lessons[0]
    );
  }, [lessons, queryId, selectedId]);

  const handleSelectLesson = useCallback(
    (lessonId: string, seekGlobalTime?: number) => {
      setSelectedId(lessonId);
      const params = new URLSearchParams();
      params.set("q", lessonId);
      if (qaMode) params.set("qa", "1");
      if (seekGlobalTime && seekGlobalTime > 0) {
        params.set("t", seekGlobalTime.toFixed(2));
      }
      router.replace(`/play?${params.toString()}`, {
        scroll: false,
      });
    },
    [qaMode, router],
  );

  return (
    <MotionPlayer
      key={activeLesson.id}
      lesson={activeLesson}
      lessons={lessons}
      onSelectLesson={handleSelectLesson}
      qaMode={qaMode}
      initialGlobalTime={initialGlobalTime}
    />
  );
}

export function PlayWorkspace({ lessons }: PlayWorkspaceProps) {
  return (
    <Suspense
      fallback={
        <MotionPlayer
          lesson={lessons[0]}
          lessons={lessons}
        />
      }
    >
      <PlayWorkspaceInner lessons={lessons} />
    </Suspense>
  );
}
