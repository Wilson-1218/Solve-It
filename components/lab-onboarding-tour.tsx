"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles, X } from "lucide-react";
import { getOnboardingTourCopy } from "@/lib/lab/cinema-shell-utils";

type RectBox = {
  top: number;
  left: number;
  width: number;
  height: number;
  right: number;
  bottom: number;
};

export const SOLVEIT_LAB_ONBOARDING_STORAGE_KEY = "solveit_lab_onboarding_v1";

export function LabOnboardingTour({
  open,
  stepIndex,
  stage1Title,
  stage2Title,
  explainLocale,
  onNext,
  onPrev,
  onClose,
}: {
  open: boolean;
  stepIndex: number;
  stage1Title: string;
  stage2Title: string;
  explainLocale: "zh-HK" | "en";
  onNext: () => void;
  onPrev: () => void;
  onClose: () => void;
}) {
  const copy = getOnboardingTourCopy(stage1Title, stage2Title, explainLocale);
  const clampedStep = Math.max(0, Math.min(copy.steps.length - 1, stepIndex));
  const step = copy.steps[clampedStep];
  const isLastStep = clampedStep === copy.steps.length - 1;

  const cardRef = useRef<HTMLDivElement | null>(null);
  const [hole, setHole] = useState<RectBox | null>(null);
  const [viewport, setViewport] = useState<{ w: number; h: number }>({
    w: 1280,
    h: 712,
  });
  const [cardSize, setCardSize] = useState<{ w: number; h: number }>({
    w: 324,
    h: 176,
  });

  useEffect(() => {
    if (!open) return;

    function measure() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setViewport({ w: vw, h: vh });
      const el = document.querySelector(`[data-tour="${step.target}"]`);
      if (!el) {
        setHole(null);
        return;
      }
      const rect = el.getBoundingClientRect();
      const pad = 6;
      const top = Math.max(2, rect.top - pad);
      const left = Math.max(2, rect.left - pad);
      const right = Math.min(vw - 2, rect.right + pad);
      const bottom = Math.min(vh - 2, rect.bottom + pad);
      setHole({
        top,
        left,
        right,
        bottom,
        width: Math.max(20, right - left),
        height: Math.max(20, bottom - top),
      });
    }

    const rafId = window.requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [open, step.target]);

  useLayoutEffect(() => {
    if (!open || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      setCardSize((prev) =>
        Math.abs(prev.w - rect.width) > 1 || Math.abs(prev.h - rect.height) > 1
          ? { w: rect.width, h: rect.height }
          : prev,
      );
    }
  }, [open, clampedStep, explainLocale, stage1Title, stage2Title]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    }
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open, onClose]);

  if (!open) return null;

  const vw = viewport.w;
  const vh = viewport.h;
  const cardW = Math.min(cardSize.w || 324, vw - 24);
  const cardH = cardSize.h || 176;
  const margin = 12;

  let cardTop = Math.max(margin, (vh - cardH) / 2);
  let cardLeft = Math.max(margin, (vw - cardW) / 2);

  if (hole) {
    if (step.target === "question-stem") {
      // Anchor right under the stem aligned to right side so center figure stays completely unobstructed
      cardTop = Math.min(vh - cardH - margin, hole.bottom + 12);
      cardLeft = Math.max(margin, Math.min(vw - cardW - margin, hole.right - cardW));
    } else if (step.target === "draw-toggle") {
      // Anchor beside left slim rail
      cardLeft = Math.min(vw - cardW - margin, hole.right + 12);
      cardTop = Math.max(margin, Math.min(vh - cardH - margin, hole.top - 16));
    } else if (step.target === "stage-progress") {
      // Anchor centered above the 2-segment progress bar
      cardTop = Math.max(margin, hole.top - cardH - 12);
      cardLeft = Math.max(
        margin,
        Math.min(vw - cardW - margin, (hole.left + hole.right) / 2 - cardW / 2),
      );
    } else {
      // next-step button at bottom-right: anchor above it, right-clamped inside viewport
      cardTop = Math.max(margin, hole.top - cardH - 12);
      cardLeft = Math.max(margin, Math.min(vw - cardW - margin, hole.right - cardW));
    }
  }

  const dimBg = "rgba(15, 23, 42, 0.56)";
  // Step 1 keeps the central geometry stage light & readable so hovered clues shine clearly
  const bottomDimBg =
    step.target === "question-stem" ? "rgba(15, 23, 42, 0.14)" : dimBg;

  return (
    <div
      data-testid="lab-onboarding-tour"
      data-tour-step={clampedStep + 1}
      role="dialog"
      aria-modal="false"
      aria-label={step.title}
      className="pointer-events-none fixed inset-0 z-50"
    >
      {/* 4 backdrop strips surrounding the spotlight cutout (cutout hole passes pointer events directly!) */}
      {hole ? (
        <>
          <div
            className="pointer-events-auto fixed top-0 right-0 left-0 transition-colors"
            style={{ height: hole.top, backgroundColor: dimBg }}
            onClick={onClose}
          />
          <div
            className="pointer-events-auto fixed left-0 transition-colors"
            style={{
              top: hole.top,
              width: hole.left,
              height: hole.height,
              backgroundColor: dimBg,
            }}
            onClick={onClose}
          />
          <div
            className="pointer-events-auto fixed right-0 transition-colors"
            style={{
              top: hole.top,
              left: hole.right,
              height: hole.height,
              backgroundColor: dimBg,
            }}
            onClick={onClose}
          />
          <div
            className="pointer-events-auto fixed right-0 bottom-0 left-0 transition-colors"
            style={{
              top: hole.bottom,
              backgroundColor: bottomDimBg,
            }}
            onClick={onClose}
          />
          <div
            data-testid="lab-tour-ring"
            className="pointer-events-none fixed rounded-xl ring-2 ring-amber-400 shadow-[0_0_0_2px_rgba(255,255,255,0.92)] transition-all duration-150"
            style={{
              top: hole.top,
              left: hole.left,
              width: hole.width,
              height: hole.height,
            }}
          />
        </>
      ) : (
        <div
          className="pointer-events-auto fixed inset-0"
          style={{ backgroundColor: dimBg }}
          onClick={onClose}
        />
      )}

      {/* Compact Popover Card */}
      <div
        ref={cardRef}
        data-testid="lab-tour-popover"
        style={{ top: cardTop, left: cardLeft }}
        className="pointer-events-auto fixed z-60 w-[324px] max-w-[calc(100vw-24px)] rounded-2xl border border-amber-300/90 bg-white p-3.5 shadow-2xl ring-1 ring-slate-900/10"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
              <Sparkles className="size-3" aria-hidden="true" />
            </span>
            <h3
              data-testid="lab-tour-title"
              className="text-[13.5px] leading-snug font-bold text-slate-900"
            >
              {step.title}
            </h3>
          </div>
          <button
            type="button"
            data-testid="lab-tour-close"
            onClick={onClose}
            aria-label={copy.skipLabel}
            className="rounded-md p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        </div>

        <p
          data-testid="lab-tour-body"
          className="mt-1.5 text-[12.5px] leading-relaxed text-slate-700"
        >
          {step.body}
        </p>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="lab-tour-skip"
              onClick={onClose}
              className="text-[11.5px] font-semibold text-slate-500 hover:text-slate-800"
            >
              {copy.skipLabel}
            </button>
            <span className="font-mono text-[11px] font-semibold text-slate-400">
              {copy.stepCounter(clampedStep, copy.steps.length)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {clampedStep > 0 ? (
              <button
                type="button"
                data-testid="lab-tour-prev"
                onClick={onPrev}
                className="inline-flex h-7 items-center gap-0.5 rounded-lg border border-slate-200 bg-white px-2 text-[11.5px] font-semibold text-slate-700 hover:bg-slate-50"
              >
                <ChevronLeft className="size-3.5" aria-hidden="true" />
                {copy.prevLabel}
              </button>
            ) : null}
            <button
              type="button"
              data-testid={isLastStep ? "lab-tour-finish" : "lab-tour-next"}
              onClick={isLastStep ? onClose : onNext}
              className="inline-flex h-7 items-center gap-0.5 rounded-lg bg-[#111827] px-2.5 text-[11.5px] font-semibold text-white hover:bg-slate-800"
            >
              {isLastStep ? (
                copy.finishLabel
              ) : (
                <>
                  {copy.nextLabel}
                  <ChevronRight className="size-3.5" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
