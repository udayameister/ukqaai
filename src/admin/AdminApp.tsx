import { useEffect, useState, type FormEvent } from 'react'
import type { Session, SupabaseClient } from '@supabase/supabase-js'
import { site } from '@/config/site'
import { Icon } from '@/components/Icon'
import { getSupabase } from '@/utils/supabase'
import { Dashboard } from './Dashboard'

type Phase = 'loading' | 'signedOut' | 'notAdmin' | 'ready' | 'error'

/** Admin panel entry: sign-in by emailed magic link, then the dashboard. */
export default function AdminApp() {
  const [db, setDb] = useState<SupabaseClient | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [phase, setPhase] = useState<Phase>('loading')
  const [error, setError] = useState('')

  useEffect(() => {
    let unsub: (() => void) | undefined
    getSupabase()
      .then(async (client) => {
        setDb(client)
        const { data } = await client.auth.getSession()
        setSession(data.session)
        const sub = client.auth.onAuthStateChange((_e, s) => setSession(s))
        unsub = () => sub.data.subscription.unsubscribe()
      })
      .catch((e) => { setError(String(e?.message ?? e)); setPhase('error') })
    return () => unsub?.()
  }, [])

  useEffect(() => {
    if (!db) return
    if (!session) { setPhase('signedOut'); return }
    // Clean the sign-in token out of the address bar.
    if (window.location.hash.includes('access_token')) history.replaceState(null, '', window.location.pathname)
    setPhase('loading')
    db.rpc('is_admin').then(({ data, error: err }) => {
      if (err) { setError(err.message); setPhase('error'); return }
      setPhase(data ? 'ready' : 'notAdmin')
    })
  }, [db, session])

  if (phase === 'loading') return <Centered><Icon name="loader" className="h-6 w-6 animate-spin text-brand" /><p className="mt-3 text-muted">Loading admin panel…</p></Centered>
  if (phase === 'error') return <Centered><Icon name="alert" className="h-6 w-6 text-red-500" /><p className="mt-3 text-muted">The admin panel could not connect to the database.</p><p className="mt-1 text-xs text-muted">{error}</p></Centered>
  if (phase === 'signedOut' || !db) return <SignIn db={db!} />
  if (phase === 'notAdmin') {
    return (
      <Centered>
        <Icon name="lock" className="h-6 w-6 text-brand" />
        <p className="mt-3 font-semibold">{session?.user.email} is not an administrator.</p>
        <p className="mt-1 text-sm text-muted">Ask the site owner to add this email to the admins list.</p>
        <button type="button" onClick={() => db.auth.signOut()} className="mt-5 rounded-full border border-line px-5 py-2 text-sm font-semibold">Sign out</button>
      </Centered>
    )
  }
  return <Dashboard db={db} email={session?.user.email ?? ''} onSignOut={() => db.auth.signOut()} />
}

function SignIn({ db }: { db: SupabaseClient }) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [msg, setMsg] = useState('')
  async function send(e: FormEvent) {
    e.preventDefault()
    setState('sending')
    const { error } = await db.auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: { shouldCreateUser: false, emailRedirectTo: `${site.url}/admin/` },
    })
    if (error) {
      setState('error')
      setMsg(/signups not allowed|not found|Signups/i.test(error.message) ? 'This email is not registered as an administrator.' : error.message)
    } else setState('sent')
  }
  return (
    <Centered>
      <div className="w-full max-w-md text-left">
        <span className="bg-brand-gradient inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white"><Icon name="lock" className="h-6 w-6" /></span>
        <h1 className="mt-5 text-3xl font-semibold">Admin sign-in</h1>
        <p className="mt-2 text-muted">Internship registrations and reports. Enter your administrator email and we will send you a secure sign-in link.</p>
        {state === 'sent' ? (
          <div role="status" className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm">
            Check <strong>{email}</strong> for an email with the sign-in link. Open it on this device; it signs you in here automatically.
          </div>
        ) : (
          <form onSubmit={send} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-email" className="text-sm font-semibold">Email</label>
              <input id="admin-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 block w-full rounded-xl border border-line bg-surface px-4 py-3 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30" />
            </div>
            {state === 'error' && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{msg}</p>}
            <button type="submit" disabled={state === 'sending'} className="bg-brand-gradient inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-white disabled:opacity-60">
              {state === 'sending' ? <><Icon name="loader" className="h-4 w-4 animate-spin" />Sending…</> : <>Send sign-in link<Icon name="send" className="h-4 w-4" /></>}
            </button>
          </form>
        )}
      </div>
    </Centered>
  )
}

function Centered({ children }: { children: React.ReactNode }) {
  return <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">{children}</div>
}
