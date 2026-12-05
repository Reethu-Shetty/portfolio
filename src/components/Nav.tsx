import { useEffect, useState } from 'react'
import { Icon } from './ui'

const links = ['about', 'skills', 'experience', 'projects', 'education', 'certifications', 'contact']

export function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [light, setLight] = useState(false)

  useEffect(() => {
    setLight(document.documentElement.dataset.theme === 'light')
    const onScroll = () => {
      let current = ''
      for (const id of links) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = 'contact'
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggle = () => {
    const next = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch { /* storage blocked */ }
    setLight(!light)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-display text-lg">RS<span className="text-orange">.</span></a>
        <ul id="menu" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 flex-col border-b border-line bg-bg p-4 lg:static lg:flex lg:flex-row lg:gap-1 lg:border-0 lg:bg-transparent lg:p-0`}>
          {links.map((id) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'true' : undefined}
                className={`block rounded-full px-3 py-2 text-sm capitalize ${active === id ? 'bg-surface text-ink' : 'text-muted hover:text-ink'}`}>{id}</a>
            </li>
          ))}
        </ul>
        <div className="flex gap-2">
          <button type="button" onClick={toggle} className="btn !px-3" aria-label={`Switch to ${light ? 'dark' : 'light'} theme`}><Icon name={light ? 'moon' : 'sun'} /></button>
          <button type="button" onClick={() => setOpen(!open)} className="btn !px-3 lg:!hidden" aria-label="Menu" aria-expanded={open} aria-controls="menu"><Icon name={open ? 'close' : 'menu'} /></button>
        </div>
      </nav>
    </header>
  )
}
