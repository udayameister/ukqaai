import { useMemo, useState } from 'react'
import { Icon } from '@/components/Icon'
import { site } from '@/config/site'
import { statusMeta, statusOrder, type Application } from '@/utils/supabase'
import type { Filters } from './Dashboard'
import { countBy, downloadCsv, fmtDate, fmtDateTime } from './util'

/** Summary report of the filtered applications: figures, breakdowns, weekly trend, printable. */
export function Reports({ rows, filters }: { rows: Application[]; filters: Filters }) {
  const [showTables, setShowTables] = useState(false)
  const data = useMemo(() => {
    const byStatus = statusOrder.map((s) => [statusMeta[s].label, rows.filter((r) => r.status === s).length] as [string, number])
    const weeks: { label: string; start: Date; n: number }[] = []
    const now = new Date(); now.setHours(0, 0, 0, 0)
    const monday = new Date(now); monday.setDate(now.getDate() - ((now.getDay() + 6) % 7))
    for (let i = 11; i >= 0; i--) {
      const start = new Date(monday); start.setDate(monday.getDate() - i * 7)
      weeks.push({ label: start.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }), start, n: 0 })
    }
    for (const r of rows) {
      const d = new Date(r.created_at)
      for (let i = weeks.length - 1; i >= 0; i--) if (d >= weeks[i].start) { weeks[i].n++; break }
    }
    return {
      byStatus,
      byTrack: countBy(rows, (r) => r.track),
      byYear: countBy(rows, (r) => r.year_of_study),
      byBranch: countBy(rows, (r) => r.branch.toUpperCase()).slice(0, 10),
      byCollege: countBy(rows, (r) => r.college).slice(0, 10),
      byDuration: countBy(rows, (r) => r.duration),
      byStart: countBy(rows, (r) => r.start_month),
      byCity: countBy(rows, (r) => r.city ?? '').filter(([k]) => k !== '—').slice(0, 10),
      weeks,
      withResume: rows.filter((r) => r.resume_path || r.resume_url).length,
      last30: rows.filter((r) => Date.now() - new Date(r.created_at).getTime() < 30 * 864e5).length,
      selected: rows.filter((r) => r.status === 'selected').length,
      colleges: new Set(rows.map((r) => r.college.trim().toLowerCase())).size,
    }
  }, [rows])

  const filterText = Object.entries(filters).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join(' · ') || 'All applications'

  return (
    <section aria-label="Reports" className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <p className="text-sm text-muted">Report covers {rows.length} application{rows.length === 1 ? '' : 's'} ({filterText}). Change the filters above to narrow it.</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setShowTables((s) => !s)} className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-semibold hover:border-brand/50">{showTables ? 'Show charts' : 'Show as tables'}</button>
          <button type="button" onClick={() => downloadCsv(rows)} disabled={!rows.length} className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-semibold hover:border-brand/50 disabled:opacity-50"><Icon name="file" className="h-4 w-4" />Download Excel (CSV)</button>
          <button type="button" onClick={() => window.print()} className="bg-brand-gradient inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-white"><Icon name="file" className="h-4 w-4" />Print / Save as PDF</button>
        </div>
      </div>

      {/* Print header */}
      <div className="hidden print:block">
        <h1 className="text-2xl font-semibold">{site.name} — Internship registrations report</h1>
        <p className="text-sm">Generated {fmtDateTime(new Date().toISOString())} · {filterText}</p>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-5 print:grid-cols-5">
        {[['Applications', rows.length], ['Last 30 days', data.last30], ['Colleges', data.colleges], ['With resume', data.withResume], ['Selected', data.selected]].map(([l, v]) => (
          <div key={l} className="bg-bg px-4 py-4"><dt className="text-xs text-muted">{l}</dt><dd className="mt-1 font-display text-2xl font-semibold tabular-nums">{v}</dd></div>
        ))}
      </dl>

      {rows.length === 0 ? (
        <div className="card mt-5 p-10 text-center text-muted">No applications to report on yet.</div>
      ) : (
        <div className="mt-5 grid gap-5 lg:grid-cols-2 print:grid-cols-2">
          <Panel title="Applications per week (last 12 weeks)" wide>
            {showTables ? <Table rows={data.weeks.map((w) => [`Week of ${w.label}`, w.n])} /> : <Columns weeks={data.weeks} />}
          </Panel>
          <Panel title="By status">{showTables ? <Table rows={data.byStatus} /> : <Bars rows={data.byStatus} total={rows.length} />}</Panel>
          <Panel title="By track">{showTables ? <Table rows={data.byTrack} /> : <Bars rows={data.byTrack} total={rows.length} />}</Panel>
          <Panel title="By year of study">{showTables ? <Table rows={data.byYear} /> : <Bars rows={data.byYear} total={rows.length} />}</Panel>
          <Panel title="By preferred duration">{showTables ? <Table rows={data.byDuration} /> : <Bars rows={data.byDuration} total={rows.length} />}</Panel>
          <Panel title="Top colleges">{showTables ? <Table rows={data.byCollege} /> : <Bars rows={data.byCollege} total={rows.length} />}</Panel>
          <Panel title="Top branches">{showTables ? <Table rows={data.byBranch} /> : <Bars rows={data.byBranch} total={rows.length} />}</Panel>
          <Panel title="By preferred start month">{showTables ? <Table rows={data.byStart} /> : <Bars rows={data.byStart} total={rows.length} />}</Panel>
          {data.byCity.length > 0 && <Panel title="Top cities / states">{showTables ? <Table rows={data.byCity} /> : <Bars rows={data.byCity} total={rows.length} />}</Panel>}
        </div>
      )}

      {/* Applicant list for the printed report */}
      <div className="hidden print:block print:break-before-page">
        <h2 className="mt-6 text-lg font-semibold">Applicants ({rows.length})</h2>
        <table className="mt-2 w-full text-left text-[10px]">
          <thead><tr className="border-b">{['Applied', 'Name', 'College', 'Branch', 'Year', 'Track', 'Duration', 'Status', 'Mobile', 'Email'].map((h) => <th key={h} className="py-1 pr-2">{h}</th>)}</tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.id} className="border-b align-top">
              <td className="py-1 pr-2">{fmtDate(r.created_at)}</td><td className="pr-2">{r.full_name}</td><td className="pr-2">{r.college}</td><td className="pr-2">{r.branch}</td>
              <td className="pr-2">{r.year_of_study.replace(/ \(.*\)/, '')}</td><td className="pr-2">{r.track}</td><td className="pr-2">{r.duration}</td><td className="pr-2">{statusMeta[r.status].label}</td><td className="pr-2">{r.phone}</td><td>{r.email}</td>
            </tr>))}</tbody>
        </table>
      </div>
    </section>
  )
}

function Panel({ title, children, wide }: { title: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <section className={`card break-inside-avoid p-5 ${wide ? 'lg:col-span-2 print:col-span-2' : ''}`} aria-label={title}>
      <h3 className="text-base font-semibold">{title}</h3>
      <div className="mt-4">{children}</div>
    </section>
  )
}

/** Single-series horizontal bars: one brand hue, value and share labelled directly. */
function Bars({ rows, total }: { rows: [string, number][]; total: number }) {
  const max = Math.max(1, ...rows.map(([, n]) => n))
  return (
    <ul className="space-y-2.5">
      {rows.map(([label, n]) => (
        <li key={label} title={`${label}: ${n} (${Math.round((n / Math.max(1, total)) * 100)}%)`}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="truncate text-fg">{label}</span>
            <span className="shrink-0 tabular-nums text-muted">{n} · {Math.round((n / Math.max(1, total)) * 100)}%</span>
          </div>
          <div className="mt-1 h-2 rounded-full bg-surface-2">
            <div className="h-2 rounded-full bg-brand print:bg-black" style={{ width: `${(n / max) * 100}%`, minWidth: n ? 4 : 0 }} />
          </div>
        </li>
      ))}
    </ul>
  )
}

/** Weekly columns with a hover value on each week. */
function Columns({ weeks }: { weeks: { label: string; n: number }[] }) {
  const max = Math.max(1, ...weeks.map((w) => w.n))
  return (
    <div>
      <div className="flex h-40 items-end gap-1.5 border-b border-line">
        {weeks.map((w) => (
          <div key={w.label} className="group relative flex h-full flex-1 flex-col justify-end" title={`Week of ${w.label}: ${w.n}`}>
            <span className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full rounded bg-fg px-1.5 py-0.5 text-[11px] font-semibold text-bg opacity-0 transition group-hover:opacity-100">{w.n}</span>
            <div className="rounded-t-[4px] bg-brand print:bg-black" style={{ height: `${(w.n / max) * 100}%`, minHeight: w.n ? 4 : 0 }} />
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex gap-1.5 text-[10px] text-muted">
        {weeks.map((w, i) => <span key={w.label} className="flex-1 text-center">{i % 2 === 0 ? w.label : ''}</span>)}
      </div>
    </div>
  )
}

function Table({ rows }: { rows: [string, number][] }) {
  return (
    <table className="w-full text-sm">
      <tbody>{rows.map(([k, v]) => <tr key={k} className="border-b border-line last:border-0"><td className="py-1.5 pr-3">{k}</td><td className="py-1.5 text-right tabular-nums">{v}</td></tr>)}</tbody>
    </table>
  )
}
