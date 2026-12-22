import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { translations, formatTemplate } from './translations';
import type { Language, TranslationDictionary } from './types';

const STORAGE_KEY = 'hkz_lab_language';

function safeStorageGet(key: string): string | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key: string, value: string): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore errors when localStorage is unavailable (private mode / blocked storage).
  }
}

export function detectSystemLanguage(): Language {
  if (typeof navigator === 'undefined') return 'en';
  const candidates: string[] = [];
  if (Array.isArray(navigator.languages) && navigator.languages.length > 0) {
    candidates.push(...navigator.languages);
  }
  if (typeof navigator.language === 'string' && navigator.language.trim()) {
    candidates.push(navigator.language);
  }

  for (const raw of candidates) {
    const normalized = raw.trim().toLowerCase().replace('_', '-');
    if (!normalized) continue;
    if (normalized === 'id' || normalized.startsWith('id-') || normalized === 'in' || normalized.startsWith('in-')) {
      return 'id';
    }
    if (normalized === 'en' || normalized.startsWith('en-')) {
      return 'en';
    }
    // Primary browser language is neither Indonesian nor English -> English fallback.
    return 'en';
  }

  return 'en';
}

export function resolveInitialLanguage(): Language {
  // 1. Saved preference in localStorage
  const saved = safeStorageGet(STORAGE_KEY);
  if (saved === 'en' || saved === 'id') {
    return saved;
  }
  // 2. System / browser language detection -> 3. English fallback
  return detectSystemLanguage();
}

interface LanguageContextValue {
  language: Language;
  t: TranslationDictionary;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguageState] = useState<Language>(() =>
    resolveInitialLanguage()
  );

  const setLanguage = useCallback((nextLang: Language) => {
    setLanguageState(nextLang);
    safeStorageSet(STORAGE_KEY, nextLang);
  }, []);

  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.meta.title;

    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t.meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t.meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t.meta.ogDescription);
  }, [language, t]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      t,
      setLanguage,
    }),
    [language, t, setLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

export { formatTemplate };
