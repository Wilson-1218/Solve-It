"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FocusEvent as ReactFocusEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { ChevronDown, ChevronUp, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

function subscribeHeaderSlot() {
  return () => {};
}

function getHeaderSlotSnapshot(): HTMLElement | null {
  return typeof document !== "undefined"
    ? document.getElementById("site-header-drawer-slot")
    : null;
}

function getHeaderSlotServerSnapshot(): HTMLElement | null {
  return null;
}

type DrawerControls = {
  close: () => void;
};

type ChildrenOrRender = ReactNode | ((controls: DrawerControls) => ReactNode);

function useAutoHideDrawer({
  controlledOpen,
  onOpenChange,
  openDelayMs = 120,
  closeDelayMs = 180,
}: {
  controlledOpen?: boolean;
  onOpenChange?: (next: boolean) => void;
  openDelayMs?: number;
  closeDelayMs?: number;
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const panelRef = useRef<HTMLDivElement>(null);
  const pointerInsideRef = useRef(false);
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const suppressHoverUntilRef = useRef(0);
  const openedAtRef = useRef(0);
  const openRef = useRef(open);

  const setOpen = useCallback(
    (next: boolean) => {
      if (next && !openRef.current) {
        openedAtRef.current = Date.now();
      }
      if (controlledOpen === undefined) {
        setInternalOpen(next);
      }
      onOpenChange?.(next);
    },
    [controlledOpen, onOpenChange],
  );

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  const clearTimers = useCallback(() => {
    if (openTimerRef.current !== null) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openNow = useCallback(() => {
    clearTimers();
    setOpen(true);
  }, [clearTimers, setOpen]);

  const closeNow = useCallback(() => {
    clearTimers();
    pointerInsideRef.current = false;
    suppressHoverUntilRef.current = Date.now() + 350;
    setOpen(false);
  }, [clearTimers, setOpen]);

  const toggleFromTrigger = useCallback(() => {
    if (!openRef.current) {
      openNow();
    } else if (Date.now() - openedAtRef.current > 350) {
      closeNow();
    }
  }, [closeNow, openNow]);

  const scheduleOpen = useCallback(() => {
    if (openTimerRef.current !== null) clearTimeout(openTimerRef.current);
    openTimerRef.current = setTimeout(() => {
      openTimerRef.current = null;
      if (pointerInsideRef.current) {
        setOpen(true);
      }
    }, openDelayMs);
  }, [openDelayMs, setOpen]);

  const scheduleClose = useCallback(() => {
    if (closeTimerRef.current !== null) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      closeTimerRef.current = null;
      if (!pointerInsideRef.current) {
        setOpen(false);
      }
    }, closeDelayMs);
  }, [closeDelayMs, setOpen]);

  const isSelectFocusedInside = useCallback(() => {
    const active = document.activeElement;
    return Boolean(
      active &&
        active.tagName === "SELECT" &&
        panelRef.current?.contains(active),
    );
  }, []);

  const handleEnter = useCallback(() => {
    pointerInsideRef.current = true;
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (openRef.current) return;
    if (Date.now() < suppressHoverUntilRef.current) return;
    scheduleOpen();
  }, [scheduleOpen]);

  const handleLeave = useCallback(() => {
    pointerInsideRef.current = false;
    if (openTimerRef.current !== null) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (isSelectFocusedInside()) return;
    scheduleClose();
  }, [isSelectFocusedInside, scheduleClose]);

  const handlePanelBlurCapture = useCallback(
    (event: ReactFocusEvent<HTMLDivElement>) => {
      if (event.target.tagName === "SELECT") {
        setTimeout(() => {
          if (!pointerInsideRef.current && !isSelectFocusedInside()) {
            scheduleClose();
          }
        }, 40);
      }
    },
    [isSelectFocusedInside, scheduleClose],
  );

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeNow();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, closeNow]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  return {
    open,
    panelRef,
    openNow,
    closeNow,
    toggleFromTrigger,
    handleEnter,
    handleLeave,
    handlePanelBlurCapture,
  };
}

function useSiteHeaderHeight() {
  const [headerHeight, setHeaderHeight] = useState(60);

  useEffect(() => {
    const header = document.querySelector<HTMLElement>("header[data-site-header]");
    if (!header) return;
    let cancelled = false;
    const measure = () => {
      if (cancelled) return;
      const h = Math.ceil(header.getBoundingClientRect().height);
      if (h > 0) setHeaderHeight(h);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(header);
    window.addEventListener("resize", measure, { passive: true });
    document.fonts?.ready.then(measure).catch(() => {});
    const raf = requestAnimationFrame(measure);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
      ro.disconnect();
    };
  }, []);

  return headerHeight;
}

export function TopAutoHideDrawer({
  summary,
  closeLabel = "收合",
  ariaLabel,
  triggerTestId,
  panelTestId,
  closeTestId,
  open: controlledOpen,
  onOpenChange,
  children,
}: {
  summary: ReactNode;
  closeLabel?: string;
  ariaLabel: string;
  triggerTestId?: string;
  panelTestId?: string;
  closeTestId?: string;
  open?: boolean;
  onOpenChange?: (next: boolean) => void;
  children: ChildrenOrRender;
}) {
  const headerHeight = useSiteHeaderHeight();
  const headerSlot = useSyncExternalStore(
    subscribeHeaderSlot,
    getHeaderSlotSnapshot,
    getHeaderSlotServerSnapshot,
  );
  const {
    open,
    panelRef,
    closeNow,
    toggleFromTrigger,
    handleEnter,
    handleLeave,
    handlePanelBlurCapture,
  } = useAutoHideDrawer({
    controlledOpen,
    onOpenChange,
    openDelayMs: 160,
    closeDelayMs: 220,
  });

  const content =
    typeof children === "function" ? children({ close: closeNow }) : children;

  const triggerNode = (
    <div
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="relative flex max-w-full items-center justify-center"
    >
      {open ? (
        <div
          aria-hidden="true"
          className="absolute top-full right-0 left-0 h-5"
        />
      ) : null}
      <button
        type="button"
        data-testid={triggerTestId}
        aria-expanded={open}
        onClick={toggleFromTrigger}
        className={cn(
          "relative z-10 inline-flex h-8 max-w-full items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors",
          open
            ? "border-foreground/35 bg-muted/80 text-foreground"
            : "border-border/80 bg-white text-foreground hover:bg-muted/70",
        )}
      >
        <SlidersHorizontal className="size-3 shrink-0 text-primary" aria-hidden="true" />
        <span className="max-w-[55vw] truncate md:max-w-[260px] lg:max-w-[340px]">
          {summary}
        </span>
        <ChevronDown
          className={cn(
            "size-3.5 shrink-0 text-muted-foreground transition-transform duration-150",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>
    </div>
  );

  return (
    <>
      {headerSlot ? createPortal(triggerNode, headerSlot) : null}

      {open ? (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-20 bg-black/10 backdrop-blur-[1px]"
          onClick={closeNow}
        />
      ) : null}

      <div
        ref={panelRef}
        role="region"
        aria-label={ariaLabel}
        aria-hidden={!open}
        inert={!open || undefined}
        data-testid={panelTestId}
        style={{ top: `${headerHeight}px` }}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onBlurCapture={handlePanelBlurCapture}
        className={cn(
          "fixed inset-x-0 z-30 transition-transform duration-200 ease-out",
          open
            ? "translate-y-0 pointer-events-auto"
            : "-translate-y-full pointer-events-none",
        )}
      >
        <div className="mx-auto max-h-[75vh] w-full max-w-[1720px] overflow-y-auto rounded-b-2xl border-x border-b border-border/85 bg-white/98 px-4 pt-4 pb-3 shadow-xl backdrop-blur-md sm:px-6 lg:px-8">
          {content}
          <div className="mt-3 flex justify-center border-t border-border/50 pt-2">
            <button
              type="button"
              data-testid={closeTestId}
              onClick={closeNow}
              className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-white px-3 py-0.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <ChevronUp className="size-3.5" aria-hidden="true" />
              {closeLabel}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export function BottomAutoHideDrawer({
  summary,
  ariaLabel,
  triggerTestId,
  panelTestId,
  closeTestId,
  closeAriaLabel = "收合分頁欄",
  open: controlledOpen,
  onOpenChange,
  children,
}: {
  summary: ReactNode;
  ariaLabel: string;
  triggerTestId?: string;
  panelTestId?: string;
  closeTestId?: string;
  closeAriaLabel?: string;
  open?: boolean;
  onOpenChange?: (next: boolean) => void;
  children: ReactNode;
}) {
  const {
    open,
    panelRef,
    openNow,
    closeNow,
    handleEnter,
    handleLeave,
    handlePanelBlurCapture,
  } = useAutoHideDrawer({
    controlledOpen,
    onOpenChange,
    openDelayMs: 160,
    closeDelayMs: 220,
  });

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center">
        <div
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          className="pointer-events-auto relative flex justify-center"
        >
          <div aria-hidden="true" className="absolute bottom-0 z-0 h-2.5 w-[min(420px,68vw)]" />
          <button
            type="button"
            data-testid={triggerTestId}
            aria-expanded={open}
            onClick={openNow}
            className={cn(
              "relative z-10 inline-flex h-7 items-center gap-1.5 rounded-t-xl border border-b-0 border-border/85 bg-white/95 px-3.5 text-xs font-medium text-foreground shadow-sm backdrop-blur transition-opacity duration-150 hover:bg-muted/70",
              open && "pointer-events-none opacity-0",
            )}
          >
            <ChevronUp className="size-3.5 text-muted-foreground" aria-hidden="true" />
            <span className="tabular-nums">{summary}</span>
          </button>
        </div>
      </div>

      <div
        role="region"
        aria-label={ariaLabel}
        aria-hidden={!open}
        inert={!open || undefined}
        data-testid={panelTestId}
        className={cn(
          "pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center transition-transform duration-200 ease-out",
          open ? "translate-y-0" : "translate-y-full",
        )}
      >
        <div
          ref={panelRef}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          onBlurCapture={handlePanelBlurCapture}
          className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 rounded-t-2xl border border-b-0 border-border/85 bg-white/98 px-4 py-2.5 shadow-xl backdrop-blur-md"
        >
          {children}
          <button
            type="button"
            data-testid={closeTestId}
            aria-label={closeAriaLabel}
            onClick={closeNow}
            className="ml-1 inline-flex size-7 items-center justify-center rounded-full border border-border/80 bg-white text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <ChevronDown className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </>
  );
}
