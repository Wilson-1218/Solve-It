import type { Metadata } from "next";
import { HomeView } from "@/components/home-view";

export const metadata: Metadata = {
  title: "Solve It｜逐步教學數學",
};

export default function HomePage() {
  return <HomeView />;
}
