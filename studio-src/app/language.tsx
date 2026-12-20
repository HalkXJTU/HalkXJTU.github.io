"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Language = "zh" | "en";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children, embedded = false }: { children: ReactNode; embedded?: boolean }) {
  const [language, setLanguageState] = useState<Language>("zh");

  useEffect(() => {
    if (embedded) return;
    let saved = "";
    try { saved = window.localStorage.getItem("halk-language") || ""; } catch { /* Optional. */ }
    const preferred: Language = saved === "en" || saved === "zh"
      ? saved
      : navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
    setLanguageState(preferred);
    document.documentElement.lang = preferred === "zh" ? "zh-CN" : "en";
    document.documentElement.dataset.language = preferred;
  }, [embedded]);

  const setLanguage = (next: Language) => {
    setLanguageState(next);
    try { window.localStorage.setItem("halk-language", next); } catch { /* Optional. */ }
    document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
    document.documentElement.dataset.language = next;
  };

  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage,
    toggleLanguage: () => setLanguage(language === "zh" ? "en" : "zh"),
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}

export function Lang({ zh, en }: { zh: ReactNode; en: ReactNode }) {
  const { language } = useLanguage();
  return <>{language === "zh" ? zh : en}</>;
}
