'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type WorkspaceLanguage = 'en' | 'lg' | 'sw';
const STORAGE_KEY = 'farmcast-preferred-language';
const dictionaries = {
  en: { overview: 'Overview', weather: 'Weather', journey: 'Crop journey', calendar: 'Farm calendar', assistant: 'AI assistant', farms: 'My farms', account: 'Account', navigate: 'NAVIGATE', personal: 'PERSONAL', signedIn: 'Signed in', signOut: 'Sign out', climate: 'Climate intelligence for your farm.' },
  lg: { overview: 'Okulambika', weather: 'Obudde', journey: 'Olugendo lw’ekirime', calendar: 'Kalenda y’ennimiro', assistant: 'Omuyambi wa AI', farms: 'Ennimiro zange', account: 'Akawunti', navigate: 'TAMBULA', personal: 'EBY’OMUNTU', signedIn: 'Oyingidde', signOut: 'Fuluma', climate: 'Amagezi ag’obudde ku nnimiro yo.' },
  sw: { overview: 'Muhtasari', weather: 'Hali ya hewa', journey: 'Safari ya zao', calendar: 'Kalenda ya shamba', assistant: 'Msaidizi wa AI', farms: 'Mashamba yangu', account: 'Akaunti', navigate: 'VINJARI', personal: 'BINAFSI', signedIn: 'Umeingia', signOut: 'Toka', climate: 'Taarifa za hali ya hewa kwa shamba lako.' },
} as const;

type LanguageContextValue = { language: WorkspaceLanguage; setLanguage: (language: WorkspaceLanguage) => void; t: (key: keyof typeof dictionaries.en) => string };
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function WorkspaceLanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<WorkspaceLanguage>('en');
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'lg' || saved === 'sw') setLanguageState(saved);
    } catch {}
    const sync = (event: Event) => {
      const candidate = event instanceof CustomEvent ? event.detail : window.localStorage.getItem(STORAGE_KEY);
      if (candidate === 'en' || candidate === 'lg' || candidate === 'sw') setLanguageState(candidate);
    };
    window.addEventListener('farmcast-language-change', sync);
    window.addEventListener('storage', sync);
    return () => { window.removeEventListener('farmcast-language-change', sync); window.removeEventListener('storage', sync); };
  }, []);
  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage: (next) => {
      setLanguageState(next);
      try { window.localStorage.setItem(STORAGE_KEY, next); } catch {}
      window.dispatchEvent(new CustomEvent('farmcast-language-change', { detail: next }));
    },
    t: (key) => dictionaries[language][key],
  }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useWorkspaceLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useWorkspaceLanguage must be used inside WorkspaceLanguageProvider');
  return context;
}
