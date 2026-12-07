import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';
import {DEFAULT_CMS_CONFIG} from '../data/bilingualData.ts';
import type {Language, LocalizedText, SiteCmsConfig, StudentMember, ThemeMode} from '../types/research.ts';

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

export function AppProvider({children}: {children: React.ReactNode}) {
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [cms, setCms] = useState<SiteCmsConfig>(DEFAULT_CMS_CONFIG);
  const [adminToken, setAdminToken] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const refreshCms = useCallback(async () => {
    try {
      const res = await fetch('/api/cms');
      if (!res.ok) return;
      const data = (await res.json()) as {cms?: SiteCmsConfig};
      if (data.cms) {
        setCms(data.cms);
      }
    } catch {
      // Keep default CMS in memory on network failure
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
