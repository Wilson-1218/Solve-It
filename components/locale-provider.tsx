"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import type { Locale } from "@/lib/catalogue/types";

const STORAGE_KEY = "solve-it.locale";
const QUESTION_STORAGE_KEY = "solve-it.question-locale";
const CHANGE_EVENT = "solve-it-locale";

export type StudyLangMode = "zh" | "en-q-zh-exp" | "en";

type LocaleContextValue = {
  locale: Locale;
  questionLocale: Locale;
  studyLangMode: StudyLangMode;
  setLocale: (locale: Locale) => void;
  setQuestionLocale: (locale: Locale) => void;
  setStudyLangMode: (mode: StudyLangMode) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function isLocale(value: string | null): value is Locale {
  return value === "zh-HK" || value === "en";
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function readLocale(): Locale {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return isLocale(saved) ? saved : "zh-HK";
}

function readQuestionLocale(): Locale {
  const saved = window.localStorage.getItem(QUESTION_STORAGE_KEY);
  return isLocale(saved) ? saved : readLocale();
}

function serverLocale(): Locale {
  return "zh-HK";
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, readLocale, serverLocale);
  const questionLocale = useSyncExternalStore(subscribe, readQuestionLocale, serverLocale);
  const studyLangMode: StudyLangMode =
    locale === "en" ? "en" : questionLocale === "en" ? "en-q-zh-exp" : "zh";

  const setLocale = (next: Locale) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    window.localStorage.setItem(QUESTION_STORAGE_KEY, next);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  const setQuestionLocale = (next: Locale) => {
    window.localStorage.setItem(QUESTION_STORAGE_KEY, next);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  const setStudyLangMode = (mode: StudyLangMode) => {
    if (mode === "zh") {
      window.localStorage.setItem(STORAGE_KEY, "zh-HK");
      window.localStorage.setItem(QUESTION_STORAGE_KEY, "zh-HK");
    } else if (mode === "en-q-zh-exp") {
      window.localStorage.setItem(STORAGE_KEY, "zh-HK");
      window.localStorage.setItem(QUESTION_STORAGE_KEY, "en");
    } else {
      window.localStorage.setItem(STORAGE_KEY, "en");
      window.localStorage.setItem(QUESTION_STORAGE_KEY, "en");
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  useEffect(() => {
    document.documentElement.lang = locale === "en" ? "en" : "zh-HK";
  }, [locale]);

  return (
    <LocaleContext.Provider
      value={{
        locale,
        questionLocale,
        studyLangMode,
        setLocale,
        setQuestionLocale,
        setStudyLangMode,
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used within LocaleProvider");
  return context;
}
