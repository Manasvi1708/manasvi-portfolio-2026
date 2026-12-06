import { FormEvent, useState } from 'react'
import { site } from '../../data/profile'

type F = { name: string; email: string; subject: string; message: string }
const empty: F = { name: '', email: '', subject: '', message: '' }

function validate(f: F) {
  const e: Partial<F> = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Please enter a valid email address.'
  if (f.subject.trim().length < 3) e.subject = 'Please add a subject.'
  if (f.message.trim().length < 10) e.message = 'Your message should be at least 10 characters.'
  return e
}

export default function ContactForm() {
  const [f, setF] = useState<F>(empty)
  const [trap, setTrap] = useState('')
  const [err, setErr] = useState<Partial<F>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'sentNoConfirm' | 'failed'>('idle')
  const set = (k: keyof F) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value })

  async function submit(e: FormEvent) {
    e.preventDefault()
    const v = validate(f); setErr(v)
    if (Object.keys(v).length) return
    setStatus('sending')
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...f, website: trap }) })
      const d = await r.json().catch(() => ({}))
      if (r.ok && d.ok) { setStatus(d.confirmation ? 'sent' : 'sentNoConfirm'); setF(empty) } else setStatus('failed')
    } catch { setStatus('failed') }
  }

  const field = (k: keyof F, label: string, type = 'text') => (
    <div>
      <label htmlFor={k} className="mb-2 block text-sm">{label}</label>
      {k === 'message'
        ? <textarea id={k} rows={6} maxLength={4000} value={f[k]} onChange={set(k)} aria-invalid={!!err[k]} aria-describedby={err[k] ? `${k}-e` : undefined} className="w-full border border-fg/25 bg-transparent p-3 focus:border-gold" />
        : <input id={k} type={type} maxLength={200} value={f[k]} onChange={set(k)} aria-invalid={!!err[k]} aria-describedby={err[k] ? `${k}-e` : undefined} className="min-h-[48px] w-full border border-fg/25 bg-transparent p-3 focus:border-gold" />}
      {err[k] && <p id={`${k}-e`} className="mt-1 text-sm text-gold">{err[k]}</p>}
    </div>
  )
  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {field('name', 'Name')}{field('email', 'Email', 'email')}{field('subject', 'Subject')}{field('message', 'Message')}
      <div aria-hidden className="absolute -left-[9999px]"><label>Leave this empty<input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} /></label></div>
      <button disabled={status === 'sending'} className="min-h-[48px] border border-chrome/30 bg-wine px-8 text-sm font-medium text-[#F3ECE8] hover:bg-[#6d2745] disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Send message'}</button>
      <div role="status" aria-live="polite" className="text-sm">
        {status === 'sent' && <p>Thank you. Your message was delivered and a confirmation email is on its way.</p>}
        {status === 'sentNoConfirm' && <p>Your message was delivered. A confirmation email could not be sent to you.</p>}
        {status === 'failed' && <p className="text-gold">Your message was not sent. Please try again, or email {site.email} directly.</p>}
      </div>
    </form>
  )
}
