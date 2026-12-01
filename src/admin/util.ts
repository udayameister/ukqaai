import type { Application } from '@/utils/supabase'
import { statusMeta } from '@/utils/supabase'

export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
export const fmtDateTime = (iso: string) => new Date(iso).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })

const columns: [string, (a: Application) => string | number][] = [
  ['Applied on', (a) => fmtDateTime(a.created_at)],
  ['Status', (a) => statusMeta[a.status].label],
  ['Full name', (a) => a.full_name],
  ['Email', (a) => a.email],
  ['Mobile', (a) => a.phone],
  ['City / State', (a) => a.city ?? ''],
  ['College', (a) => a.college],
  ['University', (a) => a.university ?? ''],
  ['Degree', (a) => a.degree],
  ['Branch', (a) => a.branch],
  ['Year of study', (a) => a.year_of_study],
  ['Graduation year', (a) => a.graduation_year],
  ['CGPA / %', (a) => a.cgpa ?? ''],
  ['Track', (a) => a.track],
  ['Duration', (a) => a.duration],
  ['Start month', (a) => a.start_month],
  ['Resume', (a) => (a.resume_path ? 'PDF uploaded (open in admin panel)' : a.resume_url ?? '')],
  ['Portfolio', (a) => a.portfolio_url ?? ''],
  ['Skills', (a) => a.skills ?? ''],
  ['Why this internship', (a) => a.motivation],
  ['Admin notes', (a) => a.admin_notes ?? ''],
  ['Position', (a) => a.job_slug],
  ['ID', (a) => a.id],
]

/** Values that a spreadsheet would run as formulas are prefixed so they stay text. */
const cell = (v: string | number) => {
  let s = String(v)
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

/** Downloads a CSV (opens in Excel) of the given applications. */
export function downloadCsv(rows: Application[]) {
  const lines = [columns.map(([h]) => h), ...rows.map((r) => columns.map(([, f]) => f(r)))].map((l) => l.map(cell).join(','))
  const blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `ukqaai-internship-applications-${new Date().toISOString().slice(0, 10)}.csv`
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

export function countBy(rows: Application[], key: (a: Application) => string) {
  const m = new Map<string, number>()
  for (const r of rows) { const k = key(r).trim() || '—'; m.set(k, (m.get(k) ?? 0) + 1) }
  return [...m.entries()].sort((a, b) => b[1] - a[1])
}
