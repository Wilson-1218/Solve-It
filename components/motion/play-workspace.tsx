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
    (lessonId: string) => {
      setSelectedId(lessonId);
      router.replace(`/play?q=${encodeURIComponent(lessonId)}`, {
        scroll: false,
      });
    },
    [router],
  );

  return (
    <MotionPlayer
      key={activeLesson.id}
      lesson={activeLesson}
      lessons={lessons}
      onSelectLesson={handleSelectLesson}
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
