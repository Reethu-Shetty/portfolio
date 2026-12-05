import { useState, type FormEvent } from 'react'
import { profile } from '../data/content'
import { Icon, Section, external } from './ui'

declare const __FORM_KEY__: string

export function Contact() {
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('botcheck')) return
    const get = (k: string) => String(data.get(k) ?? '').trim()
    if (!get('name') || !get('message')) { setStatus('Please fill in your name and message.'); return }

    if (!__FORM_KEY__) {
      const body = `${get('message')}\n\nFrom: ${get('name')} <${get('email')}>`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + get('name'))}&body=${encodeURIComponent(body)}`
      setStatus(`Opening your email app. Press send there to deliver it. If nothing opens, write to ${profile.email}.`)
      return
    }
    setBusy(true)
    setStatus('Sending…')
    try {
      data.append('access_key', __FORM_KEY__)
      data.append('subject', 'Portfolio enquiry from ' + get('name'))
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      const json = await res.json()
      if (!res.ok || !json.success) throw new Error()
      form.reset()
      setStatus('Thank you. Your message has been sent.')
    } catch {
      setStatus(`The message could not be sent. Please email ${profile.email}.`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <Section id="contact" label="Contact" title="Let’s build something useful together.">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="reveal">
          <p className="text-lg text-muted">I’m interested in entry-level opportunities in software, Python, full stack, AI/ML, generative AI, data analytics and other IT roles. If your team has a problem worth solving, I’d love to hear from you.</p>
          <dl className="my-8 space-y-3">
            <div><dt className="text-sm text-muted">Name</dt><dd className="font-semibold">{profile.name}</dd></div>
            <div><dt className="text-sm text-muted">Location</dt><dd className="font-semibold">{profile.location}</dd></div>
            <div><dt className="text-sm text-muted">Email</dt><dd className="break-all font-semibold">{profile.email}</dd></div>
          </dl>
          <div className="flex flex-wrap gap-3">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}><Icon name="mail" />Email me</a>
            <a className="btn" href={profile.linkedin} {...external}>LinkedIn <Icon name="link" /></a>
            <a className="btn" href={profile.github} {...external}>GitHub <Icon name="link" /></a>
            <a className="btn" href={profile.resume} download><Icon name="download" />Resume</a>
          </div>
        </div>
        <form onSubmit={submit} className="card reveal space-y-4 p-6">
          <label className="block">Name<input className="field mt-1" name="name" autoComplete="name" required maxLength={100} /></label>
          <label className="block">Email<input className="field mt-1" name="email" type="email" autoComplete="email" required maxLength={150} /></label>
          <label className="block">Message<textarea className="field mt-1" name="message" rows={5} required maxLength={2000} /></label>
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />
          <button className="btn btn-primary w-full disabled:opacity-60" disabled={busy}>{__FORM_KEY__ ? 'Send message' : 'Compose email'}</button>
          <p role="status" className="min-h-6 break-words text-sm text-muted">{status}</p>
        </form>
      </div>
    </Section>
  )
}
