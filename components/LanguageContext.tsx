"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

type Language = "en" | "my";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (english: string, burmese: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  children,
  showSwitcher = true,
}: {
  children: ReactNode;
  showSwitcher?: boolean;
}) {
  const [language, setLanguage] = useState<Language>("en");
  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (english: string, burmese: string) =>
        language === "en" ? english : burmese,
    }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
      {showSwitcher && (
        <button
          type="button"
          className="language-toggle"
          aria-label="Change language"
          onClick={() => setLanguage(language === "en" ? "my" : "en")}
        >
          <span className={language === "my" ? "is-active burmese" : "burmese"}>
            မြန်မာ
          </span>
          <span aria-hidden="true">|</span>
          <span className={language === "en" ? "is-active" : ""}>EN</span>
        </button>
      )}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider.");
  }
  return context;
}
