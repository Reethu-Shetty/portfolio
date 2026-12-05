import { useEffect, useState } from 'react'
import { activities, certifications, education, experience, profile, projects, skills } from './data/content'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { CaseStudy, Projects } from './components/Projects'
import { Contact } from './components/Contact'
import { Icon, Section } from './components/ui'

function Skills() {
  const [filter, setFilter] = useState('All')
  return (
    <Section id="skills" label="Toolkit" title="Technical skills">
      <div className="reveal mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter skills">
        {['All', ...skills.map((s) => s.group)].map((g) => (
          <button key={g} type="button" aria-pressed={filter === g} onClick={() => setFilter(g)} className={`btn text-sm ${filter === g ? 'btn-primary' : ''}`}>{g}</button>
        ))}
      </div>
      <div className="reveal grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.filter((s) => filter === 'All' || filter === s.group).map((s) => (
          <article key={s.group} className="card lift page p-6">
            <span className="mb-4 inline-block text-blue"><Icon name={s.icon} size={30} /></span>
            <h3 className="mb-4 text-lg font-bold">{s.group}</h3>
            <ul className="flex flex-wrap gap-2">{s.items.map((i) => <li key={i} className="rounded-lg border border-line px-3 py-1.5 transition-colors hover:border-orange">{i}</li>)}</ul>
          </article>
        ))}
      </div>
    </Section>
  )
}

export default function App() {
  const [slug, setSlug] = useState('')
  const project = projects.find((p) => p.slug === slug)

  useEffect(() => {
    const read = () => setSlug(location.hash.startsWith('#/project/') ? location.hash.slice(10) : '')
    read()
    window.addEventListener('hashchange', read)
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }, { threshold: 0.05 })
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    ;(window as unknown as { __ready: boolean }).__ready = true
    return () => { window.removeEventListener('hashchange', read); io.disconnect() }
  }, [])

  const close = () => {
    const last = slug
    history.replaceState(null, '', location.pathname + location.search)
    setSlug('')
    requestAnimationFrame(() => document.getElementById(`open-${last}`)?.focus())
  }

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-surface focus:p-3">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />

        <Section id="about" label="About me" title="Curious about technology, focused on practical solutions.">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
            <div className="reveal space-y-5 text-lg text-muted">
              <p>I’m an Information Science and Engineering graduate from CMR Institute of Technology, Bengaluru. I enjoy learning how things work and turning that understanding into projects that address real problems.</p>
              <p>My interests span software development, Python, artificial intelligence, data analytics and emerging technologies. Internships and hands-on projects have given me experience in software testing and development, research and reporting, and building with data and AI tools.</p>
              <p>I like to keep learning, and I’m looking for a team where I can contribute and grow.</p>
            </div>
            <dl className="reveal grid grid-cols-2 gap-4">
              {[['9.13/10', 'B.E. CGPA'], [String(experience.length), 'Internships'], [String(projects.length), 'Major projects'], ['2026', 'Graduation year']].map(([v, k]) => (
                <div key={k} className="card lift flex flex-col-reverse justify-end p-5"><dt className="text-sm text-muted">{k}</dt><dd className="font-display text-2xl text-blue">{v}</dd></div>
              ))}
            </dl>
          </div>
        </Section>

        <Skills />

        <Section id="experience" label="Experience" title="Where I have interned">
          <ol className="space-y-6 border-l-2 border-line pl-6 md:pl-10">
            {experience.map((e) => (
              <li key={e.company} className="reveal relative">
                <span aria-hidden="true" className="absolute -left-[33px] top-8 h-4 w-4 rounded-full border-4 border-bg bg-orange md:-left-[49px]" />
                <article className="card lift grid gap-4 p-6 md:grid-cols-[1fr_1.4fr] md:p-8">
                  <div><p className="text-sm font-semibold text-violet">{e.period}</p><h3 className="mt-2 font-display text-2xl">{e.company}</h3><p className="mt-2">{e.role}</p></div>
                  <ul className="list-disc space-y-2 pl-5 text-muted marker:text-blue">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </article>
              </li>
            ))}
          </ol>
        </Section>

        <Projects />

        <Section id="education" label="Education" title="Academic path">
          <ol className="grid gap-5 md:grid-cols-3">
            {education.map((e) => (
              <li key={e.title} className="reveal">
                <article className="card lift h-full border-t-4 !border-t-violet p-6">
                  <p className="font-display text-4xl text-blue">{e.year}</p>
                  <h3 className="mt-4 text-lg font-bold">{e.title}</h3>
                  <p className="mt-2 text-muted">{e.place}</p>
                  <p className="mt-4 font-semibold text-orange">{e.score}</p>
                </article>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="certifications" label="Beyond the classroom" title="Certifications and achievements">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c) => (
              <li key={c.title} className="reveal"><div className="card lift h-full p-5"><span className="text-violet"><Icon name="spark" size={24} /></span><h3 className="mt-3 font-bold">{c.title}</h3>{c.by && <p className="mt-1 text-sm text-muted">{c.by}</p>}</div></li>
            ))}
          </ul>
          <ul className="reveal mt-10 grid gap-6 md:grid-cols-3">
            {activities.map((a) => <li key={a.title} className="border-l-4 border-orange pl-4"><h3 className="font-bold">{a.title}</h3><p className="text-muted">{a.text}</p></li>)}
          </ul>
        </Section>

        <Contact />
      </main>
      <footer className="border-t border-line px-5 py-8 text-center text-sm text-muted">© 2026 {profile.name} · <a className="underline" href="#top">Back to top</a></footer>
      {project && <CaseStudy project={project} onClose={close} />}
    </>
  )
}
