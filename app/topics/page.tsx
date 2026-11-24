import type { Metadata } from "next";
import { TopicBrowser } from "@/components/topic-browser";

export const metadata: Metadata = {
  title: "必修部分課題",
};

export default function TopicsPage() {
  return <TopicBrowser />;
}
