import { Link, useParams } from 'react-router-dom'
import { PageHero } from '@/components/PageHero'
import { Icon } from '@/components/Icon'
import { ButtonLink, Section } from '@/components/ui'
import { CTASection } from '@/components/CTASection'
import { TechVisual } from '@/components/TechVisual'
import { getTechnology, technologies } from '@/data/technologies'
import { getService } from '@/data/services'
import { solutions } from '@/data/solutions'
import NotFound from './NotFound'

export default function TechnologyDetail() {
  const { slug = '' } = useParams()
  const t = getTechnology(slug)
  if (!t) return <NotFound />
  const related = t.services.map(getService).filter(Boolean)
  const industries = solutions.filter((s) => s.technologies.includes(t.slug))
  const others = technologies.filter((x) => x.slug !== t.slug)
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Technology', path: '/technology' }, { name: t.title, path: `/technology/${t.slug}` }]}
        eyebrow="Technology"
        title={t.title}
        intro={t.summary}
        aside={<TechVisual kind={t.visual} className="aspect-[16/10]" />}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="/contact">Start a Project</ButtonLink>
          <ButtonLink to="/training#organise" variant="secondary" icon={null}>Training in {t.short}</ButtonLink>
        </div>
      </PageHero>

      <Section labelledBy="overview">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="reveal">
            <h2 id="overview" className="text-3xl font-semibold">Overview</h2>
            <p className="mt-4 text-lg text-muted">{t.description}</p>
            <h3 className="mt-10 text-lg font-semibold">Tools we use</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {t.tools.map((x) => <li key={x} className="rounded-full border border-line bg-surface-2 px-3 py-1.5 text-sm text-fg">{x}</li>)}
            </ul>
          </div>
          <div className="stagger grid gap-5 sm:grid-cols-2">
            {t.capabilities.map((c) => (
              <div key={c.title} className="card reveal p-6">
                <Icon name="check" className="h-5 w-5 text-brand" />
                <h3 className="mt-3 text-base font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm text-muted">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section labelledBy="uses" className="section-tint border-y border-line">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="reveal">
            <h2 id="uses" className="text-3xl font-semibold">Where it helps</h2>
            <ul className="mt-6 space-y-3">
              {t.useCases.map((u) => <li key={u} className="flex gap-3 text-fg"><Icon name="arrowRight" className="mt-1 h-4 w-4 shrink-0 text-brand" />{u}</li>)}
            </ul>
            {industries.length > 0 && (
              <>
                <h3 className="mt-10 text-lg font-semibold">Industries</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {industries.map((s) => <li key={s.slug}><Link to={`/solutions/${s.slug}`} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-sm hover:border-brand/50 hover:text-brand"><Icon name={s.icon} className="h-4 w-4 text-brand" />{s.short}</Link></li>)}
                </ul>
              </>
            )}
          </div>
          <div className="reveal">
            <h2 className="text-3xl font-semibold">How we deliver it</h2>
            <div className="mt-6 grid gap-4">
              {related.map((s) => s && (
                <Link key={s.slug} to={`/services/${s.slug}`} className="card card-hover group flex items-center gap-4 p-5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand"><Icon name={s.icon} className="h-5 w-5" /></span>
                  <span className="min-w-0 flex-1"><span className="block font-semibold group-hover:text-brand">{s.title}</span><span className="mt-0.5 block text-sm text-muted line-clamp-2">{s.summary}</span></span>
                  <Icon name="arrowRight" className="h-4 w-4 shrink-0 text-brand" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section labelledBy="more-tech">
        <h2 id="more-tech" className="text-2xl font-semibold">More technology</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((o) => <li key={o.slug}><Link to={`/technology/${o.slug}`} className="card card-hover flex items-center gap-3 p-4 text-sm font-semibold hover:text-brand"><Icon name={o.icon} className="h-5 w-5 text-brand" />{o.title}</Link></li>)}
        </ul>
      </Section>
      <CTASection title={`Planning a ${t.short} project?`} text="Share your goals and constraints. We will propose a practical first step with clear success measures." primary={{ label: 'Start a Project', to: '/contact' }} secondary={{ label: 'All technology', to: '/technology' }} />
    </>
  )
}
