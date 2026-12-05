import { useEffect, useRef } from 'react'
import { profile, projects, type Project } from '../data/content'
import { Icon, Section, external } from './ui'

/** Abstract artwork used until a real screenshot is added. Carries no data. */
function Preview({ project }: { project: Project }) {
  if (project.screenshot) return <img src={project.screenshot} alt={`${project.title} screenshot`} loading="lazy" className="aspect-video w-full rounded-xl object-cover" />
  const art = {
    agent: <g><path d="M60 90H140M180 90H260M160 70V35H280V70" className="stroke-muted" fill="none" strokeWidth="2" strokeDasharray="5 5" /><circle cx="50" cy="90" r="22" className="fill-blue" /><rect x="136" y="66" width="48" height="48" rx="12" className="fill-violet" /><circle cx="270" cy="90" r="22" className="fill-orange" /></g>,
    sales: <g>{[40, 65, 50, 90, 75, 110].map((h, i) => <rect key={i} x={35 + i * 44} y={145 - h} width="28" height={h} rx="5" className={i % 2 ? 'fill-violet' : 'fill-blue'} />)}<path d="M49 80L137 65L225 40L269 20" fill="none" strokeWidth="4" className="stroke-orange" /></g>,
    health: <g><path d="M20 95H90L112 45L140 140L168 70L186 95H300" fill="none" strokeWidth="4" strokeLinejoin="round" className="stroke-blue" /><circle cx="112" cy="45" r="7" className="fill-orange" /><circle cx="168" cy="70" r="7" className="fill-violet" /></g>,
  }[project.art]
  return (
    <figure className="relative overflow-hidden rounded-xl border border-line bg-bg">
      <svg viewBox="0 0 320 180" className="aspect-video w-full" aria-hidden="true">{art}</svg>
      <figcaption className="absolute bottom-2 left-2 rounded bg-surface px-2 py-1 text-xs text-muted">Placeholder art · screenshot coming soon</figcaption>
    </figure>
  )
}

function Tags({ items }: { items: string[] }) {
  return <ul className="flex flex-wrap gap-2">{items.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{t}</li>)}</ul>
}

function Repo({ project }: { project: Project }) {
  return project.repo
    ? <a href={project.repo} {...external} className="btn">GitHub repository <Icon name="link" /></a>
    : <span className="inline-flex items-center rounded-full border border-dashed border-line px-4 py-2 text-sm text-muted">GitHub link coming soon</span>
}

export function Projects() {
  return (
    <Section id="projects" label="Selected work" title="Projects I have built">
      <div className="space-y-8">
        {projects.map((p, i) => (
          <article key={p.slug} className="reveal">
            <div className="card lift grid gap-8 p-5 md:grid-cols-2 md:p-8">
              <a href={`#/project/${p.slug}`} tabIndex={-1} aria-hidden="true" className={`self-center ${i % 2 ? 'md:order-2' : ''}`}><Preview project={p} /></a>
              <div className="flex flex-col items-start gap-5">
                <h3 className="font-display text-2xl">{p.title}</h3>
                <p className="text-muted">{p.summary}</p>
                <Tags items={p.tech} />
                <div className="mt-auto flex flex-wrap gap-3">
                  <a id={`open-${p.slug}`} href={`#/project/${p.slug}`} className="btn btn-primary" aria-label={`View project: ${p.title}`}>View Project <Icon name="arrow" /></a>
                  <Repo project={p} />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    if (!d.open) d.showModal()
    d.scrollTop = 0
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [project])
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return (
    <dialog ref={ref} aria-labelledby="case-title" onCancel={(e) => { e.preventDefault(); onClose() }}
      className="page m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-bg p-0 text-ink">
      <div className="mx-auto max-w-3xl px-5 py-8">
        <button type="button" onClick={onClose} className="btn mb-8"><Icon name="close" />Close case study</button>
        <p className="mb-3 font-semibold text-orange">Case study</p>
        <h2 id="case-title" className="font-display text-3xl leading-tight md:text-5xl">{project.title}</h2>
        <p className="my-6 text-lg text-muted">{project.overview}</p>
        <Preview project={project} />
        <h3 className="mb-4 mt-10 text-xl font-bold">What it covers</h3>
        <ol className="grid gap-3 sm:grid-cols-2">
          {project.features.map((f) => <li key={f} className="card p-4">{f}</li>)}
        </ol>
        <h3 className="mb-4 mt-10 text-xl font-bold">Technologies</h3>
        <Tags items={project.tech} />
        <div className="mt-10 flex flex-wrap gap-3">
          <Repo project={project} />
          <a className="btn" href={`mailto:${profile.email}?subject=${encodeURIComponent('Question about ' + project.title)}`}><Icon name="mail" />Ask me about it</a>
          <a className="btn btn-primary" href={`#/project/${next.slug}`}>Next project <Icon name="arrow" /></a>
        </div>
      </div>
    </dialog>
  )
}
