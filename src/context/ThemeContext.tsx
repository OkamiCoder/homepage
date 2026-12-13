import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { THEME_ORDER, type Point, type ThemeName, type ThemeTransition } from './themeTypes'

interface ThemeContextValue {
  theme: ThemeName
  cycleTheme: (origin: Point) => void
  transition: ThemeTransition | null
  commitTransition: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function ThemeProvider({ children }: { children: ReactNode }): React.JSX.Element {
  const [theme, setTheme] = useState<ThemeName>('obsidian')
  const [transition, setTransition] = useState<ThemeTransition | null>(null)

  // While a transition plays, the DOM already carries the target theme so the
  // shrinking veil of the previous color reveals it underneath.
  useEffect(() => {
    const target = transition?.to ?? theme
    document.documentElement.dataset.theme = target
  }, [theme, transition])

  const cycleTheme = useCallback(
    (origin: Point) => {
      setTheme((current) => {
        const next = THEME_ORDER[(THEME_ORDER.indexOf(current) + 1) % THEME_ORDER.length]
        if (!prefersReducedMotion()) {
          setTransition({ from: current, to: next, origin })
        }
        return next
      })
    },
    [],
  )

  const commitTransition = useCallback(() => setTransition(null), [])

  return <ThemeContext.Provider value={{ theme, cycleTheme, transition, commitTransition }}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider')
  }
  return ctx
}
