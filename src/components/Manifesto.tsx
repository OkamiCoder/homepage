import { useEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '../context/LanguageContext'

export function Manifesto(): React.JSX.Element {
  const { t } = useLanguage()
  const textRef = useRef<HTMLParagraphElement>(null)
  const words = useMemo(() => t.manifesto.text.split(' '), [t])

  useEffect(() => {
    const el = textRef.current
    if (!el) return

    // Reduced motion: skip the scrub, show the text fully visible.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.querySelectorAll<HTMLElement>('.word').forEach((w) => (w.style.opacity = '1'))
      return
    }

    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      gsap.to('.word', {
        opacity: 1,
        ease: 'none',
        stagger: 0.4,
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          end: 'bottom 45%',
          scrub: true,
        },
      })
    }, el)
    return () => ctx.revert()
  }, [words])

  return (
    <section id="manifesto" className="section manifesto" aria-labelledby="manifesto-title">
      <div className="section-inner">
        <h2 id="manifesto-title" className="kicker">
          {t.manifesto.kicker}
        </h2>

        <p className="manifesto__text" ref={textRef}>
          {words.map((word, i) => (
            // eslint-disable-next-line react/no-array-index-key — repeated words need the index
            <span key={`${word}-${i}`} className="word">
              {word}
              {i < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>

        <div className="manifesto__pillars">
          {t.manifesto.pillars.map((pillar) => (
            <article key={pillar.label} className="pillar">
              <span className="pillar__tick pillar__tick--tl" aria-hidden="true">
                +
              </span>
              <span className="pillar__tick pillar__tick--tr" aria-hidden="true">
                +
              </span>
              <span className="pillar__tick pillar__tick--bl" aria-hidden="true">
                +
              </span>
              <span className="pillar__tick pillar__tick--br" aria-hidden="true">
                +
              </span>
              <div className="pillar__kanji" aria-hidden="true">
                {pillar.kanji}
              </div>
              <h3 className="pillar__label">{pillar.label}</h3>
              <p className="pillar__text">{pillar.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
