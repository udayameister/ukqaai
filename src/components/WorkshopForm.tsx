import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { site } from '@/config/site'
import { submitToWeb3Forms } from '@/utils/web3forms'
import { programmes } from '@/data/training'
import { Icon } from './Icon'

/** "Organise a workshop" request form — sends to the company inbox through Web3Forms. */
const options = {
  orgTypes: ['Engineering college', 'University', 'Arts & science college', 'School', 'IT company', 'Research institute', 'Other'],
  programmes: [...programmes.filter((p) => p.id !== 'internships').map((p) => p.title), 'Custom programme'],
  modes: ['Online', 'On campus / on site', 'Hybrid', 'Not sure yet'],
  durations: ['Up to 3 hours', '1 day', '2–3 days', '5 days', 'Longer / semester course', 'Not sure yet'],
  audiences: ['Faculty', 'Students', 'IT professionals', 'School teachers', 'Researchers / PhD scholars', 'Mixed'],
}

const init = {
  name: '', email: '', phone: '', designation: '', organisation: '', orgType: '', city: '',
  programme: '', audience: '', participants: '', mode: '', duration: '', dates: '', message: '', consent: false,
}
type Fields = typeof init
type Key = keyof Fields
type Errors = Partial<Record<Key, string>>
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (f.organisation.trim().length < 2) e.organisation = 'Please enter your institution or organisation.'
  if (!f.orgType) e.orgType = 'Please select the type of organisation.'
  if (!f.programme) e.programme = 'Please choose a programme.'
  if (!f.audience) e.audience = 'Please select the audience.'
  if (!f.mode) e.mode = 'Please choose online, on-site or hybrid.'
  if (f.participants && !/^\d{1,4}$/.test(f.participants.trim())) e.participants = 'Please enter a number, e.g. 60.'
  if (!f.consent) e.consent = 'Please confirm you agree to us using your details to respond.'
  return e
}

export function WorkshopForm() {
  const [f, setF] = useState<Fields>(init)
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [msg, setMsg] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const startedAt = useRef(Date.now())
  const statusRef = useRef<HTMLDivElement>(null)

  const set = <K extends Key>(k: K, v: Fields[K]) => {
    setF((p) => ({ ...p, [k]: v }))
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }))
  }
  const focusStatus = () => requestAnimationFrame(() => statusRef.current?.focus())

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const errs = validate(f)
    setErrors(errs)
    if (Object.keys(errs).length) {
      setState('error'); setMsg(`Please correct the ${Object.keys(errs).length} highlighted field(s).`)
      document.getElementById(`ws-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    if (!site.integrations.web3formsKey) {
      setState('error'); setMsg(`Online requests are not connected yet. Please email ${site.contact.email}.`); focusStatus(); return
    }
    if (honeypot || Date.now() - startedAt.current < 4000) {
      setState('error'); setMsg('Your request could not be sent. Please wait a moment and try again.'); return
    }
    setState('sending')
    try {
      await submitToWeb3Forms({
        subject: `[Workshop request] ${f.programme} — ${f.organisation.trim()}`,
        'Name': f.name.trim(),
        email: f.email.trim(),
        'Phone': f.phone.trim() || '—',
        'Designation': f.designation.trim() || '—',
        'Organisation': f.organisation.trim(),
        'Organisation type': f.orgType,
        'City': f.city.trim() || '—',
        'Programme': f.programme,
        'Audience': f.audience,
        'Expected participants': f.participants.trim() || '—',
        'Mode': f.mode,
        'Duration': f.duration || '—',
        'Preferred dates': f.dates.trim() || '—',
        'Message': f.message.trim() || '—',
        'Consent': 'Yes — agreed to privacy policy',
      })
      setState('success'); setF(init)
    } catch {
      setState('error'); setMsg(`Sorry, your request could not be sent. Please try again or email ${site.contact.email}.`)
    }
    focusStatus()
  }

  if (state === 'success') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="card flex flex-col items-start gap-4 p-8 outline-none">
        <Icon name="check" className="h-10 w-10 text-emerald-500" />
        <h3 className="text-2xl font-semibold">Request received</h3>
        <p className="text-muted">Thank you. Your workshop request has been sent to our team, and we will reply by email with a proposed plan.</p>
        <button type="button" onClick={() => setState('idle')} className="font-semibold text-brand">Send another request</button>
      </div>
    )
  }

  const input = 'mt-2 block w-full rounded-xl border bg-surface px-4 py-3 text-fg placeholder:text-muted/70 transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30'
  const b = (k: Key) => (errors[k] ? 'border-red-500' : 'border-line')
  const aria = (k: Key) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `ws-${k}-error` } : {})
  const err = (k: Key) => (errors[k] ? <p id={`ws-${k}-error`} className="mt-1.5 text-sm text-red-600 dark:text-red-400">{errors[k]}</p> : null)
  const label = (k: Key, text: ReactNode, optional = false) => (
    <label htmlFor={`ws-${k}`} className="text-sm font-semibold">
      {text} {optional ? <span className="font-normal text-muted">(optional)</span> : <span aria-hidden="true" className="text-red-500">*</span>}
    </label>
  )
  const text = (k: Exclude<Key, 'consent'>, l: string, opts: { optional?: boolean; full?: boolean } & React.InputHTMLAttributes<HTMLInputElement> = {}) => {
    const { optional, full, ...rest } = opts
    return (
      <div className={full ? 'sm:col-span-2' : ''}>
        {label(k, l, optional)}
        <input id={`ws-${k}`} name={k} value={f[k] as string} onChange={(e) => set(k, e.target.value)} className={`${input} ${b(k)}`} {...aria(k)} {...rest} />
        {err(k)}
      </div>
    )
  }
  const select = (k: Exclude<Key, 'consent'>, l: string, opts: string[], o: { optional?: boolean; full?: boolean } = {}) => (
    <div className={o.full ? 'sm:col-span-2' : ''}>
      {label(k, l, o.optional)}
      <select id={`ws-${k}`} name={k} value={f[k] as string} onChange={(e) => set(k, e.target.value)} className={`${input} ${b(k)}`} {...aria(k)}>
        <option value="">Select…</option>
        {opts.map((x) => <option key={x} value={x}>{x}</option>)}
      </select>
      {err(k)}
    </div>
  )

  return (
    <form noValidate onSubmit={onSubmit} className="card p-6 sm:p-8" aria-labelledby="ws-form-title">
      <h3 id="ws-form-title" className="text-2xl font-semibold">Organise a workshop</h3>
      <p className="mt-2 text-sm text-muted">Tell us about your audience and plans. Fields marked <span className="text-red-500">*</span> are required.</p>
      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {state === 'error' && (
          <p className="mt-4 flex gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-700 dark:text-red-300">
            <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0" />{msg}
          </p>
        )}
      </div>

      <fieldset className="mt-8">
        <legend className="font-display text-lg font-semibold">1. Your details</legend>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          {text('name', 'Full name', { autoComplete: 'name', maxLength: 100 })}
          {text('email', 'Email', { type: 'email', autoComplete: 'email', maxLength: 200 })}
          {text('designation', 'Designation', { optional: true, placeholder: 'e.g. HoD, Principal, Training Manager', maxLength: 120 })}
          {text('phone', 'Phone', { optional: true, type: 'tel', autoComplete: 'tel', maxLength: 20 })}
          {text('organisation', 'Institution / Organisation', { autoComplete: 'organization', maxLength: 150 })}
          {select('orgType', 'Organisation type', options.orgTypes)}
          {text('city', 'City', { optional: true, autoComplete: 'address-level2', maxLength: 80 })}
        </div>
      </fieldset>

      <fieldset className="mt-8">
        <legend className="font-display text-lg font-semibold">2. Programme</legend>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          {select('programme', 'Programme', options.programmes, { full: true })}
          {select('audience', 'Audience', options.audiences)}
          {text('participants', 'Expected participants', { optional: true, inputMode: 'numeric', placeholder: 'e.g. 60', maxLength: 4 })}
          {select('mode', 'Mode', options.modes)}
          {select('duration', 'Duration', options.durations, { optional: true })}
          {text('dates', 'Preferred dates', { optional: true, full: true, placeholder: 'e.g. second week of February 2027', maxLength: 120 })}
          <div className="sm:col-span-2">
            {label('message', 'Topics or requirements', true)}
            <textarea id="ws-message" name="message" rows={5} maxLength={3000} value={f.message} onChange={(e) => set('message', e.target.value)} placeholder="Topics you want covered, participants’ current level, lab facilities, certificates needed…" className={`${input} border-line resize-y`} />
          </div>
        </div>
      </fieldset>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="ws-website">Leave this field empty</label>
        <input id="ws-website" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div className="mt-8">
        <div className="flex items-start gap-3">
          <input id="ws-consent" type="checkbox" checked={f.consent} onChange={(e) => set('consent', e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[var(--brand)]" {...aria('consent')} />
          <label htmlFor="ws-consent" className="text-sm text-muted">
            I agree that {site.name} may use these details to respond to my request, as described in the <Link to="/privacy-policy" className="text-brand underline underline-offset-4">privacy policy</Link>. <span aria-hidden="true" className="text-red-500">*</span>
          </label>
        </div>
        {err('consent')}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === 'sending'} className="bg-brand-gradient inline-flex min-h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60">
          {state === 'sending' ? <><Icon name="loader" className="h-4 w-4 animate-spin" />Sending…</> : <>Send request<Icon name="send" className="h-4 w-4" /></>}
        </button>
        <p className="text-xs text-muted">Prefer email? Write to <a className="text-brand underline underline-offset-4" href={`mailto:${site.contact.email}?subject=${encodeURIComponent('Workshop request')}`}>{site.contact.email}</a>.</p>
      </div>
    </form>
  )
}
