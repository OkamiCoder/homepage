import { useState } from 'react'
import { Copy, Github, Send } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { copyToClipboard } from '../lib/clipboard'

function SocialIcon({ kind }: { kind: 'github' | 'telegram' }): React.JSX.Element {
  return kind === 'github' ? <Github size={14} aria-hidden="true" /> : <Send size={14} aria-hidden="true" />
}

export function Footer(): React.JSX.Element {
  const { t } = useLanguage()
  const c = t.connect
  const [copied, setCopied] = useState(false)

  const handleCopy = async (): Promise<void> => {
    const ok = await copyToClipboard(c.copyCmd)
    if (ok) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    }
  }

  return (
    <>
      <section id="connect" className="section connect" aria-labelledby="connect-title">
        <div className="section-inner connect__inner">
          <h2 id="connect-title" className="kicker">
            {c.kicker}
          </h2>
          <p className="connect__title">{c.title}</p>

          <button
            type="button"
            className={`connect__copy${copied ? ' is-copied' : ''}`}
            onClick={() => {
              void handleCopy()
            }}
            aria-label={c.copyAria}
          >
            {copied ? (
              c.copied
            ) : (
              <>
                <Copy size={16} aria-hidden="true" /> {c.copyCmd}
              </>
            )}
          </button>

          <nav className="connect__socials" aria-label="Social links">
            <a href={c.socials[0].url} target="_blank" rel="noreferrer noopener">
              <SocialIcon kind="github" /> {c.socials[0].label}
            </a>
            <a href={c.socials[1].url} target="_blank" rel="noreferrer noopener">
              <SocialIcon kind="telegram" /> {c.socials[1].label}
            </a>
          </nav>

          <p style={{ marginTop: '1rem', color: 'var(--muted)', fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>
            {c.note}
          </p>
        </div>
      </section>

      <footer className="footer">
        <span>{t.footer.built}</span>
        <span>{t.footer.rights}</span>
      </footer>
    </>
  )
}
