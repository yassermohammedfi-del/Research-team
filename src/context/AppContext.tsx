import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';
import {DEFAULT_CMS_CONFIG} from '../data/bilingualData.ts';
import type {Language, LocalizedText, SiteCmsConfig, StudentMember, ThemeMode} from '../types/research.ts';

export const STATIC_CMS_STORAGE_KEY = 'cb_static_cms_v1';
const LANGUAGE_STORAGE_KEY = 'cb_lang_v1';
const THEME_STORAGE_KEY = 'cb_theme_v1';

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  cms: SiteCmsConfig;
  setCms: React.Dispatch<React.SetStateAction<SiteCmsConfig>>;
  refreshCms: () => Promise<void>;
  adminToken: string | null;
  setAdminToken: (token: string | null) => void;
  t: (text: LocalizedText) => string;
  getStudentForChapter: (chapterId: number) => StudentMember | undefined;
}

const AppContext = createContext<AppContextValue | null>(null);

function readStoredLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return saved === 'ar' || saved === 'en' ? saved : 'en';
  } catch {
    return 'en';
  }
}

function readStoredTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'dark' || saved === 'light' ? saved : 'light';
  } catch {
    return 'light';
  }
}

function readStoredStaticCms(): SiteCmsConfig | null {
  try {
    const raw = localStorage.getItem(STATIC_CMS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SiteCmsConfig;
    if (parsed && Array.isArray(parsed.chapters) && Array.isArray(parsed.students)) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function AppProvider({children}: {children: React.ReactNode}) {
  const [language, setLanguage] = useState<Language>(readStoredLanguage);
  const [theme, setTheme] = useState<ThemeMode>(readStoredTheme);
  const [cms, setCms] = useState<SiteCmsConfig>(() => readStoredStaticCms() ?? DEFAULT_CMS_CONFIG);
  const [adminToken, setAdminToken] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage quota errors
    }
  }, [language]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  const refreshCms = useCallback(async () => {
    try {
      const res = await fetch('/api/cms');
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = (await res.json()) as {cms?: SiteCmsConfig};
        if (data.cms) {
          setCms(data.cms);
          return;
        }
      }
    } catch {
      // Fallback to local static CMS overrides if running on GitHub Pages
    }
    const localCms = readStoredStaticCms();
    if (localCms) {
      setCms(localCms);
    }
  }, []);

  useEffect(() => {
    refreshCms();
  }, [refreshCms]);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const t = useCallback(
    (text: LocalizedText) => {
      return language === 'ar' ? text.ar : text.en;
    },
    [language],
  );

  const getStudentForChapter = useCallback(
    (chapterId: number) => {
      const chapter = cms.chapters.find((c) => c.id === chapterId);
      if (chapter) {
        const matchedById = cms.students.find((s) => s.id === chapter.assignedStudentId);
        if (matchedById) return matchedById;
      }
      return cms.students.find((s) => s.assignedChapterId === chapterId);
    },
    [cms.chapters, cms.students],
  );

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        theme,
        setTheme,
        toggleTheme,
        cms,
        setCms,
        refreshCms,
        adminToken,
        setAdminToken,
        t,
        getStudentForChapter,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used inside AppProvider');
  }
  return ctx;
}
