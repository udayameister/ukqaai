import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { PageHero } from '@/components/PageHero'
import { Icon, type IconName } from '@/components/Icon'
import { ButtonLink, Section } from '@/components/ui'
import { getJob } from '@/data/careers'
import {
  certificateRule, evaluation, foundationWeeks, milestones, phases, projectWeeks, scheduleFacts, sixtyDayPlan,
  trackPlans, weeklyRhythm, type Week,
} from '@/data/internshipSchedule'
import NotFound from './NotFound'

const SCHEDULE_SLUG = 'engineering-internship'

const phaseTone: Record<string, string> = {
  foundations: 'bg-brand/25',
  track: 'bg-brand/50',
  project: 'bg-brand/75',
  final: 'bg-brand',
}

function uniqueVideoCount() {
  const urls = new Set<string>()
  const all = [...foundationWeeks, ...projectWeeks, ...trackPlans.flatMap((t) => t.weeks)]
  all.forEach((w) => w.videos.forEach((v) => urls.add(v.url)))
  return urls.size
}

function WeekCard({ w, open }: { w: Week; open: boolean }) {
  return (
    <details className="week card group overflow-hidden" open={open || undefined}>
      <summary className="flex cursor-pointer list-none items-start gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
        <span className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
          <span className="text-[0.6rem] font-semibold uppercase leading-none tracking-wider">Week</span>
          <span className="font-display text-lg font-semibold leading-tight">{w.week}</span>
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-semibold uppercase tracking-wider text-muted">Days {w.days[0]}–{w.days[1]}</span>
          <span className="mt-1 block text-lg font-semibold text-fg">{w.title}</span>
          <span className="mt-1 block text-sm text-muted">{w.focus}</span>
        </span>
        <Icon name="chevronDown" className="mt-1 h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180 print:hidden" aria-hidden="true" />
      </summary>
      <div className="grid gap-6 border-t border-line px-5 pb-6 pt-5 sm:px-6 md:grid-cols-2">
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-muted">Syllabus</h4>
          <ul className="mt-3 space-y-2">
            {w.topics.map((t) => (
              <li key={t} className="flex gap-2.5 text-sm text-fg"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{t}</li>
            ))}
          </ul>
          <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-muted">Hands-on tasks</h4>
          <ul className="mt-3 space-y-2">
            {w.tasks.map((t) => (
              <li key={t} className="flex gap-2.5 text-sm text-fg"><Icon name="code" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{t}</li>
            ))}
          </ul>
          <p className="mt-6 rounded-xl border border-brand/25 bg-brand/5 p-4 text-sm">
            <span className="flex items-center gap-2 font-semibold text-fg"><Icon name="flag" className="h-4 w-4 text-brand" />Deliverable</span>
            <span className="mt-1 block text-muted">{w.deliverable}</span>
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-muted">Video lessons (free on YouTube)</h4>
          {w.videos.length === 0 ? (
            <p className="mt-3 text-sm text-muted">A build week: revisit the videos from your track weeks as you need them, and bring questions to your mentor.</p>
          ) : (
            <ul className="mt-3 space-y-2.5">
              {w.videos.map((v) => (
                <li key={v.url}>
                  <a
                    href={v.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex gap-3 rounded-xl border border-line bg-surface p-3 transition hover:border-brand/50"
                  >
                    <Icon name="play" className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold leading-snug text-fg">{v.title}</span>
                      <span className="mt-0.5 block text-xs text-muted">
                        {v.channel}{v.length ? ` · ${v.length}` : ''}
                        <span className="sr-only"> (opens YouTube in a new tab)</span>
                      </span>
                      <span className="hidden break-all text-[0.7rem] text-muted print:block">{v.url}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </details>
  )
}

export default function InternshipSchedule() {
  const { slug = '' } = useParams()
  const job = getJob(slug)
  const [trackId, setTrackId] = useState(trackPlans[0].id)
  const [allOpen, setAllOpen] = useState<boolean | null>(null)
  const [ver, setVer] = useState(0)
  const expand = (v: boolean) => { setAllOpen(v); setVer((n) => n + 1) }

  // Read ?track= after hydration so the prerendered HTML stays identical.
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('track')
    if (t && trackPlans.some((x) => x.id === t)) setTrackId(t)
  }, [])

  // Open every week when printing / saving as PDF.
  useEffect(() => {
    const open = () => document.querySelectorAll<HTMLDetailsElement>('details.week').forEach((d) => (d.open = true))
    window.addEventListener('beforeprint', open)
    return () => window.removeEventListener('beforeprint', open)
  }, [])

  const videoCount = useMemo(uniqueVideoCount, [])
  if (!job || slug !== SCHEDULE_SLUG) return <NotFound />

  const track = trackPlans.find((t) => t.id === trackId) ?? trackPlans[0]
  const chooseTrack = (id: string) => {
    setTrackId(id)
    const url = new URL(window.location.href)
    url.searchParams.set('track', id)
    window.history.replaceState(window.history.state, '', url)
  }
  const isOpen = (w: Week) => (allOpen === null ? w.week === 1 : allOpen)

  const facts: { icon: IconName; value: string; label: string }[] = [
    { icon: 'calendar', value: `${scheduleFacts.totalDays} days`, label: `${scheduleFacts.totalWeeks} weeks, 4 phases` },
    { icon: 'layers', value: `${trackPlans.length} tracks`, label: 'Choose one when you apply' },
    { icon: 'clock', value: scheduleFacts.hoursPerWeek, label: 'per week, flexible' },
    { icon: 'play', value: `${videoCount} video lessons`, label: 'Free YouTube courses' },
  ]

  const groups: { phase: (typeof phases)[number]; weeks: Week[] }[] = [
    { phase: phases[0], weeks: foundationWeeks },
    { phase: phases[1], weeks: track.weeks },
    { phase: phases[2], weeks: projectWeeks.filter((w) => w.week <= 12) },
    { phase: phases[3], weeks: projectWeeks.filter((w) => w.week === 13) },
  ]

  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Careers', path: '/careers' },
          { name: 'Internship', path: `/careers/${job.slug}` },
          { name: '90-day schedule', path: `/careers/${job.slug}/schedule` },
        ]}
        eyebrow="Internship · Schedule & syllabus"
        title="90-Day Internship Schedule & Syllabus"
        intro="A week-by-week plan for our engineering internship: shared foundations, a six-week syllabus in your chosen track, a guided project and a final review — with free video lessons for every topic."
      >
        <div className="mt-6 flex flex-wrap items-center gap-3 print:hidden">
          <ButtonLink to={`/careers/${job.slug}#apply`} icon="arrowRight">Apply for the internship</ButtonLink>
          <button type="button" onClick={() => window.print()} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-brand/50">
            <Icon name="printer" className="h-4 w-4" />Print / save as PDF
          </button>
        </div>
      </PageHero>

      <Section className="!pt-12 !pb-10">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <li key={f.value} className="card flex items-center gap-4 p-5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-brand"><Icon name={f.icon} className="h-5 w-5" /></span>
              <div>
                <p className="font-display text-xl font-semibold text-fg">{f.value}</p>
                <p className="text-sm text-muted">{f.label}</p>
              </div>
            </li>
          ))}
        </ul>

        <section aria-labelledby="phases" className="mt-14">
          <h2 id="phases" className="text-2xl font-semibold sm:text-3xl">The four phases</h2>
          <div className="mt-6 overflow-x-auto" aria-hidden="true">
            <div className="grid min-w-[640px] gap-[2px]" style={{ gridTemplateColumns: 'repeat(13, minmax(0, 1fr))' }}>
              {Array.from({ length: 13 }, (_, i) => i + 1).map((wk) => {
                const ph = phases.find((p) => wk >= p.weeks[0] && wk <= p.weeks[1])!
                return (
                  <div key={wk} className="text-center">
                    <div className={`h-3 rounded-[4px] ${phaseTone[ph.id]}`} />
                    <div className="mt-1.5 text-xs font-semibold text-muted">W{wk}</div>
                  </div>
                )
              })}
            </div>
          </div>
          <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {phases.map((p, i) => (
              <li key={p.id} className="card p-5">
                <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                  <span className={`h-3 w-3 rounded-[3px] ${phaseTone[p.id]}`} aria-hidden="true" />
                  Phase {i + 1} · Days {p.days[0]}–{p.days[1]}
                </span>
                <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
                <p className="mt-1 text-xs font-semibold text-brand">{p.weeks[0] === p.weeks[1] ? `Week ${p.weeks[0]}` : `Weeks ${p.weeks[0]}–${p.weeks[1]}`}</p>
                <p className="mt-2 text-sm text-muted">{p.summary}</p>
              </li>
            ))}
          </ol>
        </section>
      </Section>

      <section aria-labelledby="weekly-plan" className="border-y border-line bg-surface/50 py-16 sm:py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 id="weekly-plan" className="text-2xl font-semibold sm:text-3xl">Week-by-week plan</h2>
              <p className="mt-2 text-muted">Pick a track to see its syllabus for Weeks 3–8. Foundations, project and final review are the same for every track.</p>
            </div>
            <div className="flex gap-2 print:hidden">
              <button type="button" onClick={() => expand(true)} className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-fg hover:border-brand/50">Expand all</button>
              <button type="button" onClick={() => expand(false)} className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-fg hover:border-brand/50">Collapse all</button>
            </div>
          </div>

          <div role="group" aria-label="Choose a track" className="mt-6 flex flex-wrap gap-2 print:hidden">
            {trackPlans.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={t.id === track.id}
                onClick={() => chooseTrack(t.id)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${t.id === track.id ? 'border-transparent bg-brand-gradient text-white' : 'border-line bg-surface text-fg hover:border-brand/50'}`}
              >
                {t.short}
              </button>
            ))}
          </div>
          <div className="card mt-5 p-5" aria-live="polite">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Selected track</p>
            <p className="mt-1 text-lg font-semibold text-fg">{track.title}</p>
            <p className="mt-1 text-sm text-muted"><span className="font-semibold text-fg">By the end you will:</span> {track.outcome}</p>
          </div>

          <div className="mt-10 space-y-12">
            {groups.map(({ phase, weeks }, gi) => (
              <section key={phase.id} aria-labelledby={`ph-${phase.id}`}>
                <h3 id={`ph-${phase.id}`} className="flex flex-wrap items-baseline gap-x-3 text-xl font-semibold">
                  <span>Phase {gi + 1}: {phase.title}{phase.id === 'track' ? ` — ${track.short}` : ''}</span>
                  <span className="text-sm font-medium text-muted">Days {phase.days[0]}–{phase.days[1]}</span>
                </h3>
                <div className="mt-4 space-y-4">
                  {weeks.map((w) => <WeekCard key={`${track.id}-${w.week}-${ver}`} w={w} open={isOpen(w)} />)}
                </div>
                {phase.id === 'project' && (
                  <div className="card mt-4 p-5">
                    <h4 className="flex items-center gap-2 font-semibold"><Icon name="lightbulb" className="h-4 w-4 text-brand" />Project ideas for {track.short}</h4>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {track.projectIdeas.map((p) => <li key={p} className="flex gap-2.5 text-sm text-muted"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{p}</li>)}
                    </ul>
                    <p className="mt-3 text-xs text-muted">You may also propose your own idea; it is agreed with your mentor in Week 9.</p>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>

      <Section className="!py-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <section aria-labelledby="rhythm" className="card p-6">
            <h2 id="rhythm" className="flex items-center gap-2 text-xl font-semibold"><Icon name="calendar" className="h-5 w-5 text-brand" />A typical week</h2>
            <dl className="mt-5 divide-y divide-line">
              {weeklyRhythm.map((r) => (
                <div key={r.day} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
                  <dt className="text-sm font-semibold text-fg">{r.day}</dt>
                  <dd className="text-sm text-muted">{r.activity}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="milestones" className="card p-6">
            <h2 id="milestones" className="flex items-center gap-2 text-xl font-semibold"><Icon name="flag" className="h-5 w-5 text-brand" />Key milestones</h2>
            <ol className="mt-5 space-y-3">
              {milestones.map((m) => (
                <li key={m.day} className="flex items-center gap-4">
                  <span className="inline-flex h-10 w-16 shrink-0 items-center justify-center rounded-lg border border-brand/25 bg-brand/10 text-sm font-semibold text-brand">Day {m.day}</span>
                  <span className="text-sm text-fg">{m.title}</span>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="sixty" className="card p-6">
            <h2 id="sixty" className="flex items-center gap-2 text-xl font-semibold"><Icon name="clock" className="h-5 w-5 text-brand" />Choosing the 2-month (60-day) option?</h2>
            <p className="mt-2 text-sm text-muted">The internship can be completed in 2 or 3 months. The 60-day plan keeps the same structure in a shorter form:</p>
            <dl className="mt-4 divide-y divide-line">
              {sixtyDayPlan.map((r) => (
                <div key={r.days} className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr]">
                  <dt className="text-sm font-semibold text-fg">{r.days}</dt>
                  <dd className="text-sm text-muted">{r.plan}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="evaluation" className="card p-6">
            <h2 id="evaluation" className="flex items-center gap-2 text-xl font-semibold"><Icon name="award" className="h-5 w-5 text-brand" />Evaluation and certificate</h2>
            <ul className="mt-5 space-y-3">
              {evaluation.map((e) => (
                <li key={e.item}>
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="text-fg">{e.item}</span>
                    <span className="font-semibold text-fg">{e.weight}%</span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-surface-2" aria-hidden="true">
                    <div className="h-2 rounded-full bg-brand" style={{ width: `${e.weight}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted">{certificateRule}</p>
          </section>
        </div>

        <p className="mt-8 rounded-xl border border-line bg-surface p-5 text-sm text-muted">
          <span className="font-semibold text-fg">About the video lessons:</span> links point to free, publicly available courses on YouTube by independent educators such as freeCodeCamp.org, StatQuest, 3Blue1Brown and Stanford Online. UKQAAI Technologies is not affiliated with these creators. You are welcome to use equivalent resources — your mentor will guide you, and the schedule may be adjusted to suit each batch and project.
        </p>

        <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-brand/25 bg-brand/5 p-6 sm:flex-row sm:items-center sm:justify-between print:hidden">
          <div>
            <h2 className="text-xl font-semibold">Ready to start?</h2>
            <p className="mt-1 text-sm text-muted">Applications are open for pre-final and final year engineering students.</p>
          </div>
          <ButtonLink to={`/careers/${job.slug}#apply`}>Apply now</ButtonLink>
        </div>
      </Section>
    </>
  )
}
