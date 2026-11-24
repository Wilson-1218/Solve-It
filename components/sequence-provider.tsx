"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import { getSequence, isSequenceId } from "@/lib/catalogue";
import type { Sequence, SequenceId } from "@/lib/catalogue/types";

const STORAGE_KEY = "solve-it.sequence";
const CHANGE_EVENT = "solve-it-sequence";

type SequenceContextValue = {
  sequenceId: SequenceId;
  sequence: Sequence;
  setSequenceId: (id: SequenceId) => void;
};

const SequenceContext = createContext<SequenceContextValue | null>(null);

function subscribe(onStoreChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function readSequenceId(): SequenceId {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "dse-paper") return "dse-paper-1";
  return isSequenceId(saved) ? saved : "official";
}

function serverSequenceId(): SequenceId {
  return "official";
}

export function SequenceProvider({ children }: { children: React.ReactNode }) {
  const sequenceId = useSyncExternalStore(subscribe, readSequenceId, serverSequenceId);
  const setSequenceId = (id: SequenceId) => {
    window.localStorage.setItem(STORAGE_KEY, id);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  return (
    <SequenceContext.Provider value={{ sequenceId, sequence: getSequence(sequenceId), setSequenceId }}>
      {children}
    </SequenceContext.Provider>
  );
}

export function useSequence() {
  const context = useContext(SequenceContext);
  if (!context) throw new Error("useSequence must be used within SequenceProvider");
  return context;
}
