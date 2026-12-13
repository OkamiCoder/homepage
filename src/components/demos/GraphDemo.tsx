import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { splinePath, type Point2D } from '../../lib/graph'

const W = 560
const H = 210
const PAD = 26
const NODES = 14
// Seeded "contribution" counts for the 14-day window.
const VALUES = [3, 7, 4, 11, 9, 14, 6, 8, 12, 5, 10, 16, 9, 13] as const

function buildPoints(): Point2D[] {
  const max = Math.max(...VALUES)
  return VALUES.map((v, i) => ({
    x: PAD + (i * (W - PAD * 2)) / (NODES - 1),
    y: H - PAD - (v / max) * (H - PAD * 2),
  }))
}

export function GraphDemo(): React.JSX.Element {
  const { t } = useLanguage()
  const spec = t.showcase.demos.graph
  const points = useMemo(buildPoints, [])
  const path = useMemo(() => splinePath(points), [points])
  const [hovered, setHovered] = useState<number | null>(null)
  const pathRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    const el = pathRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const length = el.getTotalLength()
    el.style.strokeDasharray = `${length}`
    el.style.strokeDashoffset = `${length}`
    const raf = requestAnimationFrame(() => {
      el.style.transition = 'stroke-dashoffset 1.6s cubic-bezier(0.22, 1, 0.36, 1)'
      el.style.strokeDashoffset = '0'
    })
    return () => cancelAnimationFrame(raf)
  }, [])

  const nodeLabel = useCallback((i: number) => `${spec.day} ${i + 1}: ${VALUES[i]} ${spec.unit}`, [spec])

  return (
    <div>
      <svg className="graph__svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={spec.title}>
        <path ref={pathRef} className="graph__spline" d={path} />
        {points.map((p, i) => (
          <g key={p.x}>
            <circle
              className="graph__node"
              cx={p.x}
              cy={p.y}
              r={hovered === i ? 5 : 3}
              tabIndex={0}
              aria-label={nodeLabel(i)}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
            />
            {hovered === i && (
              <text className="graph__tip" x={Math.min(Math.max(p.x, PAD), W - PAD - 40)} y={p.y - 12} textAnchor="middle">
                {nodeLabel(i)}
              </text>
            )}
          </g>
        ))}
        <text className="graph__axis" x={PAD} y={H - 6} textAnchor="start">
          {spec.day} 1
        </text>
        <text className="graph__axis" x={W - PAD} y={H - 6} textAnchor="end">
          {spec.day} {NODES}
        </text>
      </svg>
    </div>
  )
}
