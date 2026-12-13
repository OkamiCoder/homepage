import { useCallback, useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

export function ArsenalMatrix(): React.JSX.Element {
  const { t } = useLanguage()
  const groups = t.arsenal.groups
  // Single-open accordion; group 0 starts open so the panel is never a dead wall.
  const [open, setOpen] = useState(0)
  const headersRef = useRef<Array<HTMLButtonElement | null>>([])

  const toggle = useCallback(
    (i: number) => {
      setOpen((current) => (current === i ? -1 : i))
    },
    [],
  )

  // Arrow keys move focus between accordion headers (WAI-ARIA accordion pattern).
  const onHeaderKeyDown = useCallback((event: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    const delta = event.key === 'ArrowDown' ? 1 : -1
    const next = (i + delta + groups.length) % groups.length
    headersRef.current[next]?.focus()
  }, [groups.length])

  return (
    <section id="arsenal" className="section" aria-labelledby="arsenal-title">
      <div className="section-inner">
        <h2 id="arsenal-title" className="kicker">
          {t.arsenal.kicker}
        </h2>
        <p className="arsenal-title">{t.arsenal.title}</p>

        <ul className="arsenal__list">
          {groups.map((group, i) => {
            const expanded = open === i
            return (
              <li key={group.name} className="acc">
                <button
                  type="button"
                  className="acc__trigger"
                  aria-expanded={expanded}
                  aria-controls={`acc-panel-${i}`}
                  id={`acc-header-${i}`}
                  ref={(el) => {
                    headersRef.current[i] = el
                  }}
                  onClick={() => toggle(i)}
                  onKeyDown={(e) => onHeaderKeyDown(e, i)}
                >
                  <span className="acc__name">
                    {expanded ? '−' : '+'} {group.name}
                  </span>
                  <span className="acc__count">[{group.tags.length}]</span>
                </button>
                <div
                  id={`acc-panel-${i}`}
                  role="region"
                  aria-labelledby={`acc-header-${i}`}
                  className="acc__panel"
                  hidden={!expanded}
                >
                  <p className="acc__note">{group.note}</p>
                  <div className="acc__tags">
                    {group.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
