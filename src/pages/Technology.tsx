import { Link } from 'react-router-dom'
import { PageHero } from '@/components/PageHero'
import { Icon } from '@/components/Icon'
import { Section } from '@/components/ui'
import { CTASection } from '@/components/CTASection'
import { TechVisual } from '@/components/TechVisual'
import { technologies } from '@/data/technologies'
import { PillarsSection } from '@/sections/Showcase'

export default function Technology() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Technology', path: '/technology' }]}
        eyebrow="Technology"
        title="The technology behind UKQAAI."
        intro="Eight technology areas power our products, our research and the solutions we build for clients — each applied with engineering discipline and scientific rigour."
      />
      <Section labelledBy="tech-grid">
        <h2 id="tech-grid" className="sr-only">Technology areas</h2>
        <div className="stagger grid gap-6 md:grid-cols-2">
          {technologies.map((t) => (
            <Link key={t.slug} to={`/technology/${t.slug}`} className="card card-hover reveal group grid gap-6 p-6 sm:grid-cols-[1fr_200px] sm:items-center">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand"><Icon name={t.icon} className="h-5 w-5" /></span>
                <h3 className="mt-4 text-xl font-semibold group-hover:text-brand">{t.title}</h3>
                <p className="mt-2 text-sm text-muted">{t.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">Learn more<Icon name="arrowRight" className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
              </div>
              <TechVisual kind={t.visual} className="aspect-[16/10]" />
            </Link>
          ))}
        </div>
      </Section>
      <div className="border-t border-line" />
      <PillarsSection />
      <CTASection title="Not sure which technology fits?" text="Describe the problem. We will recommend the simplest approach that works — and tell you honestly when AI is not the answer." primary={{ label: 'Start a Project', to: '/contact' }} secondary={{ label: 'See solutions by industry', to: '/solutions' }} />
    </>
  )
}
