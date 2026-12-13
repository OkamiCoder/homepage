import { useCallback, useState, type CSSProperties } from 'react'
import { useLanguage } from '../../context/LanguageContext'

const SWATCHES = ['#34D399', '#E11D48', '#2DD4BF', '#F59E0B', '#8B5CF6'] as const

export function NotesDemo(): React.JSX.Element {
  const { t } = useLanguage()
  const spec = t.showcase.demos.notes
  const [tab, setTab] = useState(0)
  const [accent, setAccent] = useState<string>(SWATCHES[0])
  // Checked state is keyed by `${tab}-${index}` so each tab remembers its own boxes.
  const [checked, setChecked] = useState<Record<string, boolean>>({})

  const toggle = useCallback(
    (key: string) => {
      setChecked((prev) => ({ ...prev, [key]: !prev[key] }))
    },
    [],
  )

  // ARIA tabs pattern: arrow keys move selection between tabs.
  const onTabKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
        return
      }
      event.preventDefault()
      const delta = event.key === 'ArrowRight' ? 1 : -1
      const next = (tab + delta + spec.tabs.length) % spec.tabs.length
      setTab(next)
      ;(event.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus()
    },
    [tab, spec.tabs.length],
  )

  return (
    <div style={{ '--demo-accent': accent } as CSSProperties}>
      <div className="notes__tabs" role="tablist" aria-label={spec.title}>
        {spec.tabs.map((label, i) => (
          <button
            key={label}
            type="button"
            role="tab"
            className="notes__tab"
            aria-selected={tab === i}
            tabIndex={tab === i ? 0 : -1}
            onClick={() => setTab(i)}
            onKeyDown={onTabKeyDown}
          >
            {label}
          </button>
        ))}
      </div>

      <div role="tabpanel">
        <ul className="notes__list">
          {spec.items[tab].map((item, i) => {
            const key = `${tab}-${i}`
            return (
              <li key={key} className={`notes__item${checked[key] ? ' is-done' : ''}`}>
                <input type="checkbox" checked={checked[key] ?? false} onChange={() => toggle(key)} id={`note-${key}`} />
                <label htmlFor={`note-${key}`}>{item}</label>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="notes__swatches">
        <span>{spec.accentLabel}</span>
        {SWATCHES.map((hex) => (
          <button
            key={hex}
            type="button"
            style={{ backgroundColor: hex }}
            aria-pressed={accent === hex}
            aria-label={hex}
            onClick={() => setAccent(hex)}
          />
        ))}
      </div>
    </div>
  )
}
