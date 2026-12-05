import type { ReactNode } from 'react'

const paths = {
  code: 'M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14',
  spark: 'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  database: 'M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',
  tool: 'M4 5h16v14H4zM7 10l3 2-3 2M12 15h5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  download: 'M12 3v12M7 10l5 5 5-5M4 21h16',
  mail: 'M3 5h18v14H3zM3 7l9 7 9-7',
  pin: 'M12 22s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12zM12 12a2 2 0 100-4 2 2 0 000 4z',
  sun: 'M12 16a4 4 0 100-8 4 4 0 000 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.500 17.5L5 19',
  moon: 'M20 15A9 9 0 019 4a9 9 0 1011 11z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  link: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
} as const

export type IconName = keyof typeof paths

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}

export function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <header className="reveal mb-12">
        <p className="mb-3 font-semibold text-orange">{label}</p>
        <h2 id={`${id}-title`} className="font-display text-3xl leading-tight md:text-5xl">{title}</h2>
      </header>
      {children}
    </section>
  )
}

export const external = { target: '_blank', rel: 'noopener noreferrer' }
