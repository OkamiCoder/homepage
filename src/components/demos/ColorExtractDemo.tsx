import { useCallback, useState, type CSSProperties } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { ansiForeground, hexToRgb, randomHex, rgbToString } from '../../lib/color'

export function ColorExtractDemo(): React.JSX.Element {
  const { t } = useLanguage()
  const spec = t.showcase.demos.color
  const [hex, setHex] = useState('#34D399')

  const rgb = hexToRgb(hex)
  const valid = rgb !== null

  const shuffle = useCallback(() => {
    setHex(randomHex())
  }, [])

  return (
    <div style={valid ? ({ '--demo-accent': hex.toLowerCase() } as CSSProperties) : undefined}>
      <div className="colorx__row">
        <input
          type="color"
          className="colorx__picker"
          value={valid ? (hex.startsWith('#') ? hex : `#${hex}`) : '#34d399'}
          onChange={(e) => setHex(e.target.value.toUpperCase())}
          aria-label={spec.title}
        />
        <span className="colorx__hex">{valid ? rgbToString(rgb) : 'invalid hex'}</span>
        <button type="button" className="colorx__btn" onClick={shuffle}>
          ⟳ {spec.random}
        </button>
      </div>

      {rgb && (
        <div className="colorx__ansi">
          <div>
            <code>{ansiForeground(rgb)}</code>
          </div>
          <div>
            <code>{`\\033[0m`}</code>
            <span style={{ color: hex.toLowerCase() }}>&#9679;</span>
            <span style={{ color: hex.toLowerCase() }}>{spec.ansiSample}</span>
          </div>
        </div>
      )}
    </div>
  )
}
