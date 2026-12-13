import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { HUD } from './components/HUD'
import { ProjectShowroom, HeroTerminal, Portrait } from './components/ProjectShowroom'
import { Manifesto } from './components/Manifesto'
import { ArsenalMatrix } from './components/ArsenalMatrix'
import { Footer } from './components/Footer'
import { LanguageProvider, useLanguage } from './context/LanguageContext'
import { ThemeProvider } from './context/ThemeContext'

function Hero(): React.JSX.Element {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)

  // Hero recedes (scale 0.96 + dim) as the showcase slides over it.
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scale: 1, filter: 'brightness(1)' },
        {
          scale: 0.96,
          filter: 'brightness(0.55)',
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
        },
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="hero" ref={sectionRef} className="hero" aria-label={t.sections[0]}>
      <div className="hero__grid">
        <div>
          <p className="kicker hero__kicker">{t.hero.kicker}</p>
          <h1 className="hero__name">{t.hero.name}</h1>
          <p className="hero__serif">{t.hero.serifLine}</p>
          <p className="hero__bio">{t.hero.bio}</p>
        </div>
        <div className="hero__portrait">
          <Portrait alt={t.hero.portraitAlt} tag={t.hero.portraitTag} />
        </div>
        <div className="hero__terminal">
          <HeroTerminal />
        </div>
      </div>
    </section>
  )
}

function Site(): React.JSX.Element {
  // Lenis smooth scroll; keep ScrollTrigger in sync with its scroll events.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({ duration: 1.1 })
    gsap.registerPlugin(ScrollTrigger)
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number): void => {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    const rafId = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <HUD />
      <main>
        <Hero />
        <ProjectShowroom />
        <Manifesto />
        <ArsenalMatrix />
        <Footer />
      </main>
    </>
  )
}

export default function App(): React.JSX.Element {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Site />
      </LanguageProvider>
    </ThemeProvider>
  )
}
