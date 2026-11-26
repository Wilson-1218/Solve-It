"use client";

import { useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { messages } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

export function LessonDiagram({
  questionSvg,
  locateSvg,
}: {
  questionSvg: string;
  locateSvg: string;
}) {
  const { locale } = useLocale();
  const copy = messages.bank;
  const [showWork, setShowWork] = useState(false);
  const svg = (showWork ? locateSvg : questionSvg).replace(/^\uFEFF?\s*<\?xml[^>]*>\s*/i, "");
  return (
    <figure className="figure-stage question-figure sketch mt-3 p-3">
      <div className="mb-2 flex flex-wrap gap-2">
        <button type="button" className={cn("border px-2 py-1 text-sm", !showWork && "bg-[#111827] text-white")} onClick={() => setShowWork(false)}>
          {copy.originalFigure[locale]}
        </button>
        <button type="button" className={cn("border border-[#fecaca] px-2 py-1 text-sm", showWork && "bg-[#dc2626] text-white")} onClick={() => setShowWork(true)}>
          {copy.construction[locale]}
        </button>
      </div>
      <div dangerouslySetInnerHTML={{ __html: svg }} />
    </figure>
  );
}
