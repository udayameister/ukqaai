import { useCallback, useEffect, useMemo, useState } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import { Icon } from '@/components/Icon'
import { APPLICATIONS_TABLE, RESUME_BUCKET, statusMeta, statusOrder, type Application, type ApplicationStatus } from '@/utils/supabase'
import { jobs } from '@/data/careers'
import { Reports } from './Reports'
import { downloadCsv, fmtDate, fmtDateTime } from './util'

type Tab = 'applications' | 'reports'
const PAGE = 25

export interface Filters { q: string; status: '' | ApplicationStatus; track: string; year: string; duration: string; from: string; to: string }
const emptyFilters: Filters = { q: '', status: '', track: '', year: '', duration: '', from: '', to: '' }

export function applyFilters(rows: Application[], f: Filters) {
  const q = f.q.trim().toLowerCase()
  return rows.filter((r) =>
    (!q || [r.full_name, r.email, r.phone, r.college, r.branch, r.city ?? '', r.university ?? ''].some((v) => v.toLowerCase().includes(q))) &&
    (!f.status || r.status === f.status) &&
    (!f.track || r.track === f.track) &&
    (!f.year || r.year_of_study === f.year) &&
    (!f.duration || r.duration === f.duration) &&
    (!f.from || r.created_at.slice(0, 10) >= f.from) &&
    (!f.to || r.created_at.slice(0, 10) <= f.to),
  )
}

export function Dashboard({ db, email, onSignOut }: { db: SupabaseClient; email: string; onSignOut: () => void }) {
  const [rows, setRows] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [tab, setTab] = useState<Tab>('applications')
  const [filters, setFilters] = useState<Filters>(emptyFilters)
  const [page, setPage] = useState(0)
  const [openId, setOpenId] = useState<string | null>(null)
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [bulkStatus, setBulkStatus] = useState<'' | ApplicationStatus>('')
  const [toast, setToast] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    const { data, error: err } = await db.from(APPLICATIONS_TABLE).select('*').order('created_at', { ascending: false })
    if (err) setError(err.message)
    else { setRows((data ?? []) as Application[]); setError('') }
    setLoading(false)
  }, [db])
  useEffect(() => { load() }, [load])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 3000); return () => clearTimeout(t) }, [toast])

  const filtered = useMemo(() => applyFilters(rows, filters), [rows, filters])
  const pageRows = filtered.slice(page * PAGE, page * PAGE + PAGE)
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE))
  useEffect(() => setPage(0), [filters])

  const options = useMemo(() => ({
    tracks: [...new Set([...jobs.flatMap((j) => j.tracks.map((t) => t.title)), ...rows.map((r) => r.track)])],
    years: [...new Set([...jobs.flatMap((j) => j.yearOptions), ...rows.map((r) => r.year_of_study)])],
    durations: [...new Set([...jobs.flatMap((j) => j.durationOptions), ...rows.map((r) => r.duration)])],
  }), [rows])

  const counts = useMemo(() => {
    const c: Record<string, number> = {}
    for (const r of rows) c[r.status] = (c[r.status] ?? 0) + 1
    return c
  }, [rows])

  async function update(id: string, patch: Partial<Application>) {
    const { data, error: err } = await db.from(APPLICATIONS_TABLE).update(patch).eq('id', id).select('*').single()
    if (err) { setToast(`Could not save: ${err.message}`); return false }
    setRows((rs) => rs.map((r) => (r.id === id ? (data as Application) : r)))
    setToast('Saved')
    return true
  }

  async function applyBulk() {
    if (!bulkStatus || selected.size === 0) return
    const ids = [...selected]
    const { data, error: err } = await db.from(APPLICATIONS_TABLE).update({ status: bulkStatus }).in('id', ids).select('*')
    if (err) { setToast(`Could not update: ${err.message}`); return }
    const byId = new Map((data as Application[]).map((r) => [r.id, r]))
    setRows((rs) => rs.map((r) => byId.get(r.id) ?? r))
    setSelected(new Set()); setBulkStatus('')
    setToast(`${ids.length} application${ids.length > 1 ? 's' : ''} set to ${statusMeta[bulkStatus].label}`)
  }

  async function remove(app: Application) {
    if (app.resume_path) await db.storage.from(RESUME_BUCKET).remove([app.resume_path])
    const { error: err } = await db.from(APPLICATIONS_TABLE).delete().eq('id', app.id)
    if (err) { setToast(`Could not delete: ${err.message}`); return }
    setRows((rs) => rs.filter((r) => r.id !== app.id))
    setOpenId(null)
    setToast('Application deleted')
  }

  const open = rows.find((r) => r.id === openId) ?? null
  const allOnPage = pageRows.length > 0 && pageRows.every((r) => selected.has(r.id))

  return (
    <div className="container-x py-8 sm:py-10 print:max-w-none print:p-0">
      {/* Top bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div>
          <p className="eyebrow">Admin panel</p>
          <h1 className="mt-1 text-3xl font-semibold">Internship registrations</h1>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <span className="hidden text-muted sm:inline">{email}</span>
          <button type="button" onClick={load} className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-4 font-semibold hover:border-brand/50"><Icon name="workflow" className="h-4 w-4" />Refresh</button>
          <button type="button" onClick={onSignOut} className="inline-flex min-h-10 items-center rounded-full border border-line px-4 font-semibold hover:border-brand/50">Sign out</button>
        </div>
      </div>

      {/* KPI strip */}
      <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4 lg:grid-cols-7 print:hidden">
        <Kpi label="Total" value={rows.length} />
        {statusOrder.map((s) => <Kpi key={s} label={statusMeta[s].label} value={counts[s] ?? 0} />)}
      </dl>

      {/* Tabs */}
      <div role="tablist" aria-label="Admin sections" className="mt-8 flex gap-2 border-b border-line print:hidden">
        {(['applications', 'reports'] as Tab[]).map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} type="button" onClick={() => setTab(t)}
            className={`-mb-px border-b-2 px-4 py-2.5 text-sm font-semibold capitalize ${tab === t ? 'border-brand text-fg' : 'border-transparent text-muted hover:text-fg'}`}>
            {t === 'applications' ? `Applications (${rows.length})` : 'Reports'}
          </button>
        ))}
      </div>

      {error && <p role="alert" className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-700 dark:text-red-300">{error}</p>}
      {loading && rows.length === 0 ? (
        <p className="mt-10 flex items-center gap-2 text-muted"><Icon name="loader" className="h-5 w-5 animate-spin" />Loading applications…</p>
      ) : (
        <>
          <FilterBar filters={filters} setFilters={setFilters} options={options} />

          {tab === 'reports' ? (
            <Reports rows={filtered} filters={filters} />
          ) : (
            <section aria-label="Applications" className="mt-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-muted">{filtered.length} of {rows.length} applications</p>
                <div className="flex flex-wrap items-center gap-2">
                  {selected.size > 0 && (
                    <>
                      <span className="text-sm text-muted">{selected.size} selected:</span>
                      <label className="sr-only" htmlFor="bulk-status">Set status</label>
                      <select id="bulk-status" value={bulkStatus} onChange={(e) => setBulkStatus(e.target.value as ApplicationStatus)} className="min-h-10 rounded-full border border-line bg-surface px-3 text-sm">
                        <option value="">Set status…</option>
                        {statusOrder.map((s) => <option key={s} value={s}>{statusMeta[s].label}</option>)}
                      </select>
                      <button type="button" disabled={!bulkStatus} onClick={applyBulk} className="bg-brand-gradient min-h-10 rounded-full px-4 text-sm font-semibold text-white disabled:opacity-50">Apply</button>
                    </>
                  )}
                  <button type="button" onClick={() => downloadCsv(filtered)} disabled={!filtered.length} className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-semibold hover:border-brand/50 disabled:opacity-50">
                    <Icon name="file" className="h-4 w-4" />Download Excel (CSV)
                  </button>
                </div>
              </div>

              {filtered.length === 0 ? (
                <div className="card mt-4 p-10 text-center text-muted">{rows.length ? 'No applications match these filters.' : 'No applications yet. They will appear here as students apply on the Careers page.'}</div>
              ) : (
                <div className="card mt-4 overflow-x-auto">
                  <table className="w-full min-w-[860px] text-left text-sm">
                    <thead className="border-b border-line bg-surface-2/60 text-xs uppercase tracking-wider text-muted">
                      <tr>
                        <th className="w-10 px-4 py-3"><input type="checkbox" aria-label="Select all on this page" checked={allOnPage} onChange={(e) => setSelected((s) => { const n = new Set(s); pageRows.forEach((r) => (e.target.checked ? n.add(r.id) : n.delete(r.id))); return n })} className="h-4 w-4 accent-[var(--brand)]" /></th>
                        <th className="px-3 py-3">Applied</th><th className="px-3 py-3">Name</th><th className="px-3 py-3">College</th>
                        <th className="px-3 py-3">Branch · Year</th><th className="px-3 py-3">Track</th><th className="px-3 py-3">Status</th><th className="px-3 py-3"><span className="sr-only">Open</span></th>
                      </tr>
                    </thead>
                    <tbody>
                      {pageRows.map((r) => (
                        <tr key={r.id} className="border-b border-line last:border-0 hover:bg-surface-2/50">
                          <td className="px-4 py-3"><input type="checkbox" aria-label={`Select ${r.full_name}`} checked={selected.has(r.id)} onChange={(e) => setSelected((s) => { const n = new Set(s); e.target.checked ? n.add(r.id) : n.delete(r.id); return n })} className="h-4 w-4 accent-[var(--brand)]" /></td>
                          <td className="whitespace-nowrap px-3 py-3 text-muted">{fmtDate(r.created_at)}</td>
                          <td className="px-3 py-3"><button type="button" onClick={() => setOpenId(r.id)} className="text-left font-semibold text-fg hover:text-brand">{r.full_name}</button><div className="text-xs text-muted">{r.email}</div></td>
                          <td className="max-w-[220px] px-3 py-3"><div className="truncate">{r.college}</div></td>
                          <td className="px-3 py-3 text-muted">{r.branch} · {r.year_of_study.replace(/ \(.*\)/, '')}</td>
                          <td className="max-w-[200px] px-3 py-3"><div className="truncate">{r.track}</div></td>
                          <td className="px-3 py-3"><StatusPill s={r.status} /></td>
                          <td className="px-3 py-3 text-right"><button type="button" onClick={() => setOpenId(r.id)} className="rounded-full border border-line px-3 py-1 text-xs font-semibold hover:border-brand/50">View</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {pages > 1 && (
                <nav aria-label="Pages" className="mt-4 flex items-center justify-end gap-2 text-sm">
                  <button type="button" disabled={page === 0} onClick={() => setPage((p) => p - 1)} className="rounded-full border border-line px-3 py-1.5 disabled:opacity-40">Previous</button>
                  <span className="text-muted">Page {page + 1} of {pages}</span>
                  <button type="button" disabled={page >= pages - 1} onClick={() => setPage((p) => p + 1)} className="rounded-full border border-line px-3 py-1.5 disabled:opacity-40">Next</button>
                </nav>
              )}
            </section>
          )}
        </>
      )}

      {open && <Detail app={open} db={db} onClose={() => setOpenId(null)} onUpdate={update} onDelete={remove} />}
      {toast && <div role="status" className="print:hidden fixed bottom-5 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-fg px-5 py-2.5 text-sm font-semibold text-bg shadow-xl">{toast}</div>}
    </div>
  )
}

function Kpi({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-bg px-4 py-4">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-1 font-display text-2xl font-semibold tabular-nums">{value}</dd>
    </div>
  )
}

export function StatusPill({ s }: { s: ApplicationStatus }) {
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusMeta[s].tone}`}>{statusMeta[s].label}</span>
}

function FilterBar({ filters, setFilters, options }: { filters: Filters; setFilters: (f: Filters) => void; options: { tracks: string[]; years: string[]; durations: string[] } }) {
  const set = (k: keyof Filters, v: string) => setFilters({ ...filters, [k]: v })
  const field = 'min-h-10 rounded-xl border border-line bg-surface px-3 text-sm'
  const active = Object.values(filters).some(Boolean)
  return (
    <div className="mt-5 flex flex-wrap items-end gap-2 print:hidden" role="search" aria-label="Filter applications">
      <div className="min-w-[200px] flex-1">
        <label htmlFor="f-q" className="text-xs font-semibold text-muted">Search</label>
        <input id="f-q" value={filters.q} onChange={(e) => set('q', e.target.value)} placeholder="Name, email, phone, college…" className={`${field} mt-1 w-full`} />
      </div>
      <Sel id="f-status" label="Status" value={filters.status} onChange={(v) => set('status', v)} options={statusOrder.map((s) => [s, statusMeta[s].label])} cls={field} />
      <Sel id="f-track" label="Track" value={filters.track} onChange={(v) => set('track', v)} options={options.tracks.map((t) => [t, t])} cls={`${field} max-w-[220px]`} />
      <Sel id="f-year" label="Year" value={filters.year} onChange={(v) => set('year', v)} options={options.years.map((t) => [t, t])} cls={field} />
      <Sel id="f-duration" label="Duration" value={filters.duration} onChange={(v) => set('duration', v)} options={options.durations.map((t) => [t, t])} cls={field} />
      <div><label htmlFor="f-from" className="text-xs font-semibold text-muted">From</label><input id="f-from" type="date" value={filters.from} onChange={(e) => set('from', e.target.value)} className={`${field} mt-1 block`} /></div>
      <div><label htmlFor="f-to" className="text-xs font-semibold text-muted">To</label><input id="f-to" type="date" value={filters.to} onChange={(e) => set('to', e.target.value)} className={`${field} mt-1 block`} /></div>
      {active && <button type="button" onClick={() => setFilters(emptyFilters)} className="min-h-10 rounded-full px-3 text-sm font-semibold text-brand">Clear filters</button>}
    </div>
  )
}

function Sel({ id, label, value, onChange, options, cls }: { id: string; label: string; value: string; onChange: (v: string) => void; options: [string, string][]; cls: string }) {
  return (
    <div>
      <label htmlFor={id} className="text-xs font-semibold text-muted">{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={`${cls} mt-1 block`}>
        <option value="">All</option>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </div>
  )
}

function Detail({ app, db, onClose, onUpdate, onDelete }: { app: Application; db: SupabaseClient; onClose: () => void; onUpdate: (id: string, p: Partial<Application>) => Promise<boolean>; onDelete: (a: Application) => void }) {
  const [notes, setNotes] = useState(app.admin_notes ?? '')
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [resumeBusy, setResumeBusy] = useState(false)
  useEffect(() => { setNotes(app.admin_notes ?? ''); setConfirmDelete(false) }, [app.id, app.admin_notes])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  async function openResume() {
    if (!app.resume_path) return
    setResumeBusy(true)
    const { data, error } = await db.storage.from(RESUME_BUCKET).createSignedUrl(app.resume_path, 600)
    setResumeBusy(false)
    if (data?.signedUrl) window.open(data.signedUrl, '_blank', 'noopener')
    else if (error) alertInline(error.message)
  }
  const [inlineErr, setInlineErr] = useState('')
  const alertInline = (m: string) => setInlineErr(m)

  const rows: [string, React.ReactNode][] = [
    ['Email', <a className="text-brand underline underline-offset-4" href={`mailto:${app.email}`}>{app.email}</a>],
    ['Mobile', <a className="text-brand underline underline-offset-4" href={`tel:${app.phone.replace(/\s/g, '')}`}>{app.phone}</a>],
    ['City / State', app.city || '—'],
    ['College', app.college],
    ['University', app.university || '—'],
    ['Degree · Branch', `${app.degree} · ${app.branch}`],
    ['Year of study', app.year_of_study],
    ['Graduation year', String(app.graduation_year)],
    ['CGPA / %', app.cgpa || '—'],
    ['Track', app.track],
    ['Duration · Start', `${app.duration} · ${app.start_month}`],
    ['Skills', app.skills || '—'],
    ['Portfolio', app.portfolio_url ? <a className="break-all text-brand underline underline-offset-4" href={app.portfolio_url} target="_blank" rel="noopener noreferrer">{app.portfolio_url}</a> : '—'],
    ['Applied', fmtDateTime(app.created_at)],
    ['Last updated', app.updated_at ? `${fmtDateTime(app.updated_at)} by ${app.updated_by}` : '—'],
  ]

  return (
    <div className="fixed inset-0 z-[65] flex justify-end print:hidden" role="dialog" aria-modal="true" aria-labelledby="detail-title">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-black/40" />
      <div className="relative h-full w-full max-w-xl overflow-y-auto border-l border-line bg-bg p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="detail-title" className="text-2xl font-semibold">{app.full_name}</h2>
            <p className="mt-1 text-sm text-muted">{app.track}</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-full border border-line px-3 py-1.5 text-sm font-semibold" autoFocus>Close</button>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {app.resume_path && <button type="button" onClick={openResume} disabled={resumeBusy} className="bg-brand-gradient inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-white"><Icon name="file" className="h-4 w-4" />{resumeBusy ? 'Opening…' : 'Open resume (PDF)'}</button>}
          {app.resume_url && <a href={app.resume_url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-semibold hover:border-brand/50"><Icon name="link" className="h-4 w-4" />Resume link</a>}
          <a href={`mailto:${app.email}?subject=${encodeURIComponent('Your UKQAAI internship application')}`} className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-semibold hover:border-brand/50"><Icon name="mail" className="h-4 w-4" />Email applicant</a>
        </div>
        {inlineErr && <p className="mt-2 text-sm text-red-600">{inlineErr}</p>}

        <div className="mt-6">
          <label htmlFor="d-status" className="text-sm font-semibold">Status</label>
          <select id="d-status" value={app.status} onChange={(e) => onUpdate(app.id, { status: e.target.value as ApplicationStatus })} className="mt-2 block min-h-11 w-full rounded-xl border border-line bg-surface px-3">
            {statusOrder.map((s) => <option key={s} value={s}>{statusMeta[s].label}</option>)}
          </select>
        </div>

        <dl className="mt-6 divide-y divide-line rounded-2xl border border-line">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[130px_1fr] gap-3 px-4 py-2.5 text-sm">
              <dt className="text-muted">{k}</dt><dd className="text-fg">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6">
          <h3 className="text-sm font-semibold">Why this internship</h3>
          <p className="mt-2 whitespace-pre-wrap rounded-xl bg-surface-2/60 p-4 text-sm text-fg">{app.motivation}</p>
        </div>

        <div className="mt-6">
          <label htmlFor="d-notes" className="text-sm font-semibold">Admin notes <span className="font-normal text-muted">(only admins see these)</span></label>
          <textarea id="d-notes" rows={4} maxLength={5000} value={notes} onChange={(e) => setNotes(e.target.value)} className="mt-2 block w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm" />
          <button type="button" disabled={notes === (app.admin_notes ?? '')} onClick={() => onUpdate(app.id, { admin_notes: notes || null })} className="bg-brand-gradient mt-3 min-h-10 rounded-full px-5 text-sm font-semibold text-white disabled:opacity-50">Save notes</button>
        </div>

        <div className="mt-10 border-t border-line pt-6">
          {confirmDelete ? (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm">
              <p>Permanently delete this application{app.resume_path ? ' and its resume file' : ''}? This cannot be undone.</p>
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => onDelete(app)} className="rounded-full bg-red-600 px-4 py-2 font-semibold text-white">Yes, delete</button>
                <button type="button" onClick={() => setConfirmDelete(false)} className="rounded-full border border-line px-4 py-2 font-semibold">Cancel</button>
              </div>
            </div>
          ) : (
            <button type="button" onClick={() => setConfirmDelete(true)} className="text-sm font-semibold text-red-600">Delete application…</button>
          )}
        </div>
      </div>
    </div>
  )
}
