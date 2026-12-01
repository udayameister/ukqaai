import { lazy, Suspense, useEffect, useState } from 'react'
import { Icon } from '@/components/Icon'
import { databaseConfigured } from '@/utils/supabase'

const AdminApp = lazy(() => import('@/admin/AdminApp'))

/** /admin — loads the admin panel in the browser only (never prerendered, never indexed). */
export default function Admin() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const shell = (
    <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <Icon name="loader" className="h-6 w-6 animate-spin text-brand" />
      <p className="mt-3 text-muted">Loading admin panel…</p>
    </div>
  )
  if (!mounted) return shell
  if (!databaseConfigured()) {
    return (
      <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
        <Icon name="lock" className="h-6 w-6 text-brand" />
        <h1 className="mt-3 text-2xl font-semibold">Admin panel not connected yet</h1>
        <p className="mt-2 max-w-md text-muted">The internship registrations database has not been connected. Add the Supabase URL and public key in the site settings to turn on the admin panel.</p>
      </div>
    )
  }
  return <Suspense fallback={shell}><AdminApp /></Suspense>
}
