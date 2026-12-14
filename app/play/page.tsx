import type { Metadata } from "next";
import { MotionPlayer } from "@/components/motion/motion-player";
import { MOTION_2026_P2_Q38 } from "@/lib/motion/clips-2026-p2-q38";

export const metadata: Metadata = {
  title: "微電影講解 PoC · 2026 P2 Q38｜Solve It",
  description:
    "Solve-It 有聲幾何動畫微電影試作引擎：分段可重播、鏡頭推拉、角弧搬家軌跡、以及針對單一步驟問 AI。",
};

export default function PlayPocPage() {
  return <MotionPlayer lesson={MOTION_2026_P2_Q38} />;
}
