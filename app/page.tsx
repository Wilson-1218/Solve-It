import type { Metadata } from "next";
import { HomeView } from "@/components/home-view";

export const metadata: Metadata = {
  title: "Solve It｜解題坊",
};

export default function HomePage() {
  return <HomeView />;
}
