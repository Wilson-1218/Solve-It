import type { Metadata } from "next";
import { PlayWorkspace } from "@/components/motion/play-workspace";
import { MOTION_LESSONS } from "@/lib/motion/registry";

export const metadata: Metadata = {
  title: "微電影講解 · 有聲幾何動畫｜Solve It",
  description:
    "Solve-It 有聲幾何動畫微電影引擎：先試做草稿、分段逆推／順推粵語講解、互動點圖思考與針對單一步驟問 AI。",
};

export default function PlayPocPage() {
  return <PlayWorkspace lessons={MOTION_LESSONS} />;
}
