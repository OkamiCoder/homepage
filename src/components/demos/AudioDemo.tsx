import { useCallback, useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'

const BAR_COUNT = 24
// Two detuned sines through a lowpass = cheap ambient pad.
const OSCILLATORS = [
  { type: 'sine' as OscillatorType, freq: 110 },
  { type: 'sine' as OscillatorType, freq: 164.81 },
  { type: 'triangle' as OscillatorType, freq: 220.5 },
]

interface AudioRig {
  ctx: AudioContext
  analyser: AnalyserNode
  stop: () => void
}

function startAmbient(): AudioRig {
  const ctx = new AudioContext()
  const gain = ctx.createGain()
  gain.gain.value = 0
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 480
  const analyser = ctx.createAnalyser()
  analyser.fftSize = 256

  const oscs = OSCILLATORS.map(({ type, freq }) => {
    const osc = ctx.createOscillator()
    osc.type = type
    osc.frequency.value = freq
    osc.detune.value = (Math.random() - 0.5) * 12
    osc.connect(filter)
    osc.start()
    return osc
  })

  filter.connect(gain)
  gain.connect(analyser)
  analyser.connect(ctx.destination)

  // Fade in to avoid a click.
  gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 1.2)

  return {
    ctx,
    analyser,
    stop: () => {
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4)
      setTimeout(() => {
        for (const osc of oscs) osc.stop()
        void ctx.close()
      }, 450)
    },
  }
}

export function AudioDemo(): React.JSX.Element {
  const { t } = useLanguage()
  const spec = t.showcase.demos.audio
  const [playing, setPlaying] = useState(false)
  const rigRef = useRef<AudioRig | null>(null)
  const rafRef = useRef(0)
  const barsRef = useRef<Array<HTMLSpanElement | null>>([])

  const teardown = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    rigRef.current?.stop()
    rigRef.current = null
    for (const bar of barsRef.current) {
      if (bar) bar.style.height = '8%'
    }
  }, [])

  const start = useCallback(() => {
    teardown()
    const rig = startAmbient()
    rigRef.current = rig
    setPlaying(true)

    const bins = new Uint8Array(rig.analyser.frequencyBinCount)
    const tick = () => {
      rig.analyser.getByteFrequencyData(bins)
      barsRef.current.forEach((bar, i) => {
        if (!bar) return
        const level = bins[Math.floor((i / BAR_COUNT) * bins.length)] / 255
        bar.style.height = `${Math.max(8, level * 100)}%`
      })
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [teardown])

  const toggle = useCallback(() => {
    if (playing) {
      teardown()
      setPlaying(false)
    } else {
      start()
    }
  }, [playing, start, teardown])

  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current)
      rigRef.current?.stop()
      rigRef.current = null
    }
  }, [])

  return (
    <div>
      <button type="button" className="audio__btn" onClick={toggle} aria-pressed={playing}>
        {playing ? spec.stop : spec.play}
      </button>
      <div className="audio__bars" aria-hidden="true">
        {Array.from({ length: BAR_COUNT }, (_, i) => (
          <span key={i} ref={(el) => { barsRef.current[i] = el }} />
        ))}
      </div>
    </div>
  )
}
