import { Link } from 'react-router-dom'
import { PageHero } from '@/components/PageHero'
import { Icon } from '@/components/Icon'
import { Section, SectionHeader } from '@/components/ui'
import { CTASection } from '@/components/CTASection'
import { ServiceCard } from '@/components/ServiceCard'
import { solutions } from '@/data/solutions'
import { services } from '@/data/services'

export default function Solutions() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Solutions', path: '/solutions' }]}
        eyebrow="Solutions"
        title="Solutions for every sector we serve."
        intro="We start from your challenges, not from a technology. Explore how UKQAAI helps each industry — and the services we use to deliver."
      />
      <Section labelledBy="by-industry">
        <SectionHeader id="by-industry" eyebrow="By industry" title="Challenges we solve." />
        <div className="space-y-6">
          {solutions.map((s) => (
            <article key={s.slug} className="card reveal grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr_1.2fr]">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand"><Icon name={s.icon} className="h-5 w-5" /></span>
                <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.summary}</p>
                <Link to={`/solutions/${s.slug}`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">Explore<Icon name="arrowRight" className="h-4 w-4" /></Link>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Challenges</p>
                <ul className="mt-3 space-y-2">{s.challenges.map((c) => <li key={c} className="flex gap-2.5 text-sm text-fg"><Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />{c}</li>)}</ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">How UKQAAI helps</p>
                <ul className="mt-3 space-y-2">{s.approach.map((a) => <li key={a.title} className="flex gap-2.5 text-sm"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand" /><span><span className="font-semibold text-fg">{a.title}:</span> <span className="text-muted">{a.description}</span></span></li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section labelledBy="by-service" className="section-tint border-y border-line">
        <SectionHeader id="by-service" eyebrow="By service" title="Services that deliver our solutions." intro="Each service is labelled by maturity, so you always know what is available today." />
        <div className="stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
        </div>
      </Section>
      <CTASection />
    </>
  )
}
