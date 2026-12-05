import { useEffect, useState } from 'react'
import { profile, roles } from '../data/content'
import { Icon, external } from './ui'

function Typed() {
  const [text, setText] = useState(roles[1])
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let word = 1, len = roles[1].length, dir = -1, wait = 20
    const t = setInterval(() => {
      if (wait > 0) { wait--; return }
      len += dir
      if (len === 0) { dir = 1; word = (word + 1) % roles.length }
      if (dir === 1 && len === roles[word].length) { dir = -1; wait = 24 }
      setText(roles[word].slice(0, len))
    }, 70)
    return () => clearInterval(t)
  }, [])
  return <span aria-hidden="true">{text}<span className="caret text-orange">_</span></span>
}

/** Decorative: three skill orbits around the initials. */
function Orbit() {
  const rings = [
    { size: 'inset-0', cls: 'orbit', tags: ['Python', 'AI / ML'], color: 'bg-blue' },
    { size: 'inset-[16%]', cls: 'orbit-rev', tags: ['SQL'], color: 'bg-violet' },
    { size: 'inset-[32%]', cls: 'orbit', tags: ['Data'], color: 'bg-orange' },
  ]
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[26rem]">
      {rings.map((r) => (
        <div key={r.size} className={`absolute ${r.size}`}>
          <div className={`${r.cls} relative h-full w-full rounded-full border border-line`}>
            {r.tags.map((t, i) => (
              <span key={t} className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 ${i ? 'top-full' : 'top-0'}`}>
                <span className={`${r.cls === 'orbit' ? 'orbit-rev' : 'orbit'} flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface px-3 py-1 text-sm`}>
                  <i className={`h-2 w-2 rounded-full ${r.color}`} />{t}
                </span>
              </span>
            ))}
          </div>
        </div>
      ))}
      <div className="absolute inset-0 grid place-items-center"><span className="font-display text-4xl">RS<span className="text-orange">.</span></span></div>
    </div>
  )
}

export function Hero() {
  return (
    <div id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="grid-bg absolute inset-0" />
      <div className="relative mx-auto grid min-h-svh max-w-6xl items-center gap-14 px-5 pb-16 pt-28 lg:grid-cols-[1.35fr_1fr]">
        <div className="rise">
          <p className="mb-5 flex items-center gap-2 text-muted"><Icon name="pin" />Bengaluru, India</p>
          <h1>
            <span className="mb-4 block text-lg font-bold uppercase tracking-widest text-blue">{profile.name}</span>
            <span className="block font-display text-4xl leading-[1.08] sm:text-6xl">Building Ideas Into <span className="text-violet">Digital Solutions</span><span className="text-orange">.</span></span>
          </h1>
          <p className="sr-only">{roles.join(' | ')}</p>
          <p className="mt-6 h-8 text-xl font-semibold"><Typed /></p>
          <p className="mt-4 max-w-xl text-lg text-muted">I am an Information Science and Engineering graduate passionate about technology, software development, artificial intelligence and building practical digital solutions.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">Explore My Work <Icon name="arrow" /></a>
            <a href={profile.resume} download className="btn"><Icon name="download" />Download Resume</a>
            <a href={profile.linkedin} {...external} className="btn">LinkedIn <Icon name="link" /></a>
            <a href={profile.github} {...external} className="btn">GitHub <Icon name="link" /></a>
          </div>
        </div>
        <Orbit />
      </div>
    </div>
  )
}
