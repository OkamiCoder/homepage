import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { en, type Dict } from '../data/en'
import { ru } from '../data/ru'
import type { Language } from './themeTypes'

type Dictionary = typeof en

interface LanguageContextValue {
  lang: Language
  t: Dict
  setLang: (lang: Language) => void
}

const DICTS: Record<Language, Dictionary> = { en, ru }

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }): React.JSX.Element {
  const [lang, setLang] = useState<Language>('en')
  const t = DICTS[lang]

  const change = useCallback((next: Language) => {
    setLang(next)
    document.documentElement.lang = next
  }, [])

  return <LanguageContext.Provider value={{ lang, t, setLang: change }}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider')
  }
  return ctx
}

export type { Dict }
