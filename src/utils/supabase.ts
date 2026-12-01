import type { SupabaseClient } from '@supabase/supabase-js'
import { site } from '@/config/site'

/** True once the Supabase URL and public key are filled in (src/config/site.ts or env variables). */
export const databaseConfigured = () => Boolean(site.integrations.supabaseUrl && site.integrations.supabaseAnonKey)

let client: Promise<SupabaseClient> | null = null

/** Loads the Supabase library only when needed, so ordinary pages stay light. */
export function getSupabase(): Promise<SupabaseClient> {
  if (!databaseConfigured()) return Promise.reject(new Error('Database not configured'))
  if (!client) {
    client = import('@supabase/supabase-js').then(({ createClient }) =>
      createClient(site.integrations.supabaseUrl, site.integrations.supabaseAnonKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'implicit' },
      }),
    )
  }
  return client
}

export const RESUME_BUCKET = 'resumes'
export const APPLICATIONS_TABLE = 'internship_applications'

export type ApplicationStatus = 'new' | 'shortlisted' | 'interview' | 'selected' | 'rejected' | 'withdrawn'

export interface Application {
  id: string
  created_at: string
  job_slug: string
  full_name: string
  email: string
  phone: string
  city: string | null
  college: string
  university: string | null
  degree: string
  branch: string
  year_of_study: string
  graduation_year: number
  cgpa: string | null
  track: string
  duration: string
  start_month: string
  resume_path: string | null
  resume_url: string | null
  portfolio_url: string | null
  skills: string | null
  motivation: string
  consent: boolean
  status: ApplicationStatus
  admin_notes: string | null
  updated_at: string | null
  updated_by: string | null
}

export const statusMeta: Record<ApplicationStatus, { label: string; tone: string }> = {
  new: { label: 'New', tone: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30' },
  shortlisted: { label: 'Shortlisted', tone: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30' },
  interview: { label: 'Interview', tone: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30' },
  selected: { label: 'Selected', tone: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30' },
  rejected: { label: 'Rejected', tone: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30' },
  withdrawn: { label: 'Withdrawn', tone: 'bg-zinc-500/15 text-zinc-700 dark:text-zinc-300 border-zinc-500/30' },
}
export const statusOrder: ApplicationStatus[] = ['new', 'shortlisted', 'interview', 'selected', 'rejected', 'withdrawn']
