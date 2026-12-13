import { useCallback } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'
import { THEME_LABELS, THEME_BG } from '../context/themeTypes'
import { useUtcClock } from '../hooks/useUtcClock'
import { useScrollSpy } from '../hooks/useScrollSpy'
import type { Language } from '../context/themeTypes'

export const SECTION_IDS = ['hero', 'showcase', 'manifesto', 'arsenal', 'connect'] as const

export function HUD(): React.JSX.Element {
  const { t, lang, setLang } = useLanguage()
  const { theme, cycleTheme, transition, commitTransition } = useTheme()
  const clock = useUtcClock()
  const active = useScrollSpy([...SECTION_IDS])

  const handleCycle = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const rect = event.currentTarget.getBoundingClientRect()
      cycleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
    },
    [cycleTheme],
  )

  return (
    <>
      <header className="hud">
        <a className="hud__brand" href={`#${SECTION_IDS[0]}`} aria-label="OKAMICODER — home">
          OKAMICODER&nbsp;//&nbsp;<span className="kanji">狼</span>
        </a>

        <div className="hud__meta">
          <span className="hud__clock" aria-label={t.hud.clockLabel}>
            {clock} {t.hud.clockLabel}
          </span>

          <div className="hud__group" role="group" aria-label={t.hud.langAria}>
            {(['en', 'ru'] as const).map((code) => (
              <button
                key={code}
                type="button"
                className="hud-btn"
                aria-pressed={lang === code}
                onClick={() => setLang(code as Language)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="hud__group">
            <button type="button" className="hud-btn" onClick={handleCycle} aria-label={t.hud.themeAria}>
              {THEME_LABELS[theme]}
            </button>
          </div>
        </div>
      </header>

      <ScrollRail active={active} labels={t.sections} />

      {transition && (
        <div
          key={`${transition.from}-${transition.to}`}
          className="theme-veil"
          style={
            {
              backgroundColor: THEME_BG[transition.from],
              '--veil-x': `${transition.origin.x}px`,
              '--veil-y': `${transition.origin.y}px`,
            } as React.CSSProperties
          }
          onAnimationEnd={(e) => {
            if (e.animationName === 'theme-unveil') commitTransition()
          }}
          aria-hidden="true"
        />
      )}
    </>
  )
}

function ScrollRail({ active, labels }: { active: string; labels: string[] }): React.JSX.Element {
  return (
    <nav className="rail" aria-label="Sections">
      {SECTION_IDS.map((id, i) => (
        <a key={id} href={`#${id}`} className={`rail__link${active === id ? ' is-active' : ''}`}>
          {`0${i}`} {labels[i]}
        </a>
      ))}
    </nav>
  )
}
