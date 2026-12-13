import { useCallback, useEffect, useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

interface Entry {
  id: number
  kind: 'cmd' | 'out'
  text: string
}

interface TypingState {
  command: string
  chars: number
}

const TYPE_MS = 34
const LINE_MS = 70

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/** Resolves the typed command to output lines, or null for `clear` / unknown. */
function resolveCommand(
  raw: string,
  unknownTemplate: string,
  outputs: {
    neofetch: string[]
    whoami: string[]
    ls: string[]
    cat: string[]
  },
): { lines: string[]; isClear: boolean } {
  const cmd = raw.trim().toLowerCase()
  if (cmd === 'clear') {
    return { lines: [], isClear: true }
  }
  if (cmd === 'neofetch') {
    return { lines: outputs.neofetch, isClear: false }
  }
  if (cmd === 'whoami') {
    return { lines: outputs.whoami, isClear: false }
  }
  if (cmd === 'ls' || cmd.startsWith('ls ') || cmd.startsWith('ls.')) {
    return { lines: outputs.ls, isClear: false }
  }
  if (cmd.startsWith('cat ')) {
    return { lines: outputs.cat, isClear: false }
  }
  return { lines: [unknownTemplate.replace('{cmd}', raw.trim())], isClear: false }
}

export function HeroTerminal(): React.JSX.Element {
  const { t } = useLanguage()
  const spec = t.hero.terminal
  const [entries, setEntries] = useState<Entry[]>([
    { id: 0, kind: 'out', text: 'okami-sh v1.0.0 — type a command, or use the pills' },
  ])
  const [typing, setTyping] = useState<TypingState | null>(null)
  const [input, setInput] = useState('')
  const busyRef = useRef(false)
  const aliveRef = useRef(true)
  const nextIdRef = useRef(1)
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    aliveRef.current = true
    return () => {
      aliveRef.current = false
    }
  }, [])

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight })
  }, [entries, typing])

  const runCommand = useCallback(
    async (raw: string) => {
      if (busyRef.current || !raw.trim()) {
        return
      }
      busyRef.current = true
      setInput('')

      // Realistic echo: type the command character by character.
      setTyping({ command: raw.trim(), chars: 0 })
      for (let i = 1; i <= raw.trim().length; i++) {
        await sleep(TYPE_MS)
        if (!aliveRef.current) return
        setTyping({ command: raw.trim(), chars: i })
      }
      setTyping(null)

      const { lines, isClear } = resolveCommand(raw, spec.unknown, spec.outputs)

      if (isClear) {
        setEntries([])
        busyRef.current = false
        return
      }

      for (const line of lines) {
        await sleep(LINE_MS)
        if (!aliveRef.current) return
        setEntries((prev) => [...prev, { id: nextIdRef.current++, kind: 'out', text: line }])
      }
      busyRef.current = false
    },
    [spec],
  )

  const runPreset = useCallback(
    (cmd: string) => {
      void runCommand(cmd)
    },
    [runCommand],
  )

  return (
    <div className="terminal" role="group" aria-label={spec.title}>
      <div className="terminal__bar">
        <span className="terminal__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{spec.title}</span>
      </div>

      <div className="terminal__body" ref={bodyRef} aria-live="polite" aria-atomic="false">
        {entries.map((entry) => (
          <div key={entry.id} className={`term-line term-line--${entry.kind}`}>
            {entry.kind === 'cmd' ? `okami@homepage:~$ ${entry.text}` : entry.text}
          </div>
        ))}
        {typing && (
          <div className="term-line term-line--cmd">
            {`okami@homepage:~$ ${typing.command.slice(0, typing.chars)}`}
            <span className="caret" aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="terminal__pillars" aria-label="presets">
        {spec.presets.map((preset) => (
          <button key={preset.cmd} type="button" className="terminal__pill" onClick={() => runPreset(preset.cmd)}>
            {preset.label}
          </button>
        ))}
      </div>

      <form
        className="terminal__form"
        onSubmit={(e) => {
          e.preventDefault()
          void runCommand(input)
        }}
      >
        <label className="terminal__prompt" htmlFor="okami-sh-input">
          okami@homepage:~$
        </label>
        <input
          id="okami-sh-input"
          className="terminal__input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={spec.hint}
          autoComplete="off"
          spellCheck={false}
          aria-label={spec.title}
        />
      </form>
    </div>
  )
}
