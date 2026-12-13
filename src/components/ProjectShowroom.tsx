import type { ReactNode } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { HeroTerminal } from './HeroTerminal'
import { Portrait } from './Portrait'
import { NotesDemo } from './demos/NotesDemo'
import { GraphDemo } from './demos/GraphDemo'
import { ColorExtractDemo } from './demos/ColorExtractDemo'
import { AudioDemo } from './demos/AudioDemo'

function DemoPanel({ title, hint, children }: { title: string; hint: string; children: ReactNode }): React.JSX.Element {
  return (
    <section className="demo-panel">
      <header className="demo-panel__head">
        <strong>{title}</strong>
        <span className="demo-panel__hint">{hint}</span>
      </header>
      <div className="demo-panel__body">{children}</div>
    </section>
  )
}

export function ProjectShowroom(): React.JSX.Element {
  const { t } = useLanguage()
  const s = t.showcase

  return (
    <section id="showcase" className="section showcase" aria-labelledby="showcase-title">
      <div className="section-inner">
        <div className="showcase__head">
          <h2 id="showcase-title">{s.title}</h2>
          <p className="kicker">{s.kicker}</p>
        </div>

        <div className="showcase__grid">
          <div>
            <p className="kicker">{s.projectsLabel}</p>
            <div className="showcase__projects">
              {s.projects.map((project) => (
                <a key={project.name} className="project-card" href={project.url} target="_blank" rel="noreferrer noopener">
                  <div>
                    <span className="project-card__name">{project.name}</span>
                    <span className="project-card__stack">{project.stack}</span>
                  </div>
                  <p className="project-card__desc">{project.desc}</p>
                  <p className="project-card__link">→ {project.url.replace('https://', '')}</p>
                </a>
              ))}
            </div>
          </div>

          <div>
            <DemoPanel title={s.demos.notes.title} hint={s.demos.notes.hint}>
              <NotesDemo />
            </DemoPanel>
            <DemoPanel title={s.demos.graph.title} hint={s.demos.graph.hint}>
              <GraphDemo />
            </DemoPanel>
            <DemoPanel title={s.demos.color.title} hint={s.demos.color.hint}>
              <ColorExtractDemo />
            </DemoPanel>
            <DemoPanel title={s.demos.audio.title} hint={s.demos.audio.hint}>
              <AudioDemo />
            </DemoPanel>
          </div>
        </div>
      </div>
    </section>
  )
}

export { HeroTerminal, Portrait }
