import { Link } from 'react-router-dom'
import { Icon } from '@/components/Icon'
import { ButtonLink, Section } from '@/components/ui'
import { CTASection } from '@/components/CTASection'
import { HeroIllustration } from '@/sections/HeroIllustration'
import { HeroVideo } from '@/sections/HeroVideo'
import {
  NewsSection, PillarsSection, ProductsSection, ResearchSection, SolutionsSection, TechnologySection, TrainingSection,
} from '@/sections/Showcase'
import { site } from '@/config/site'

const facts = [
  { value: '8', label: 'Technology areas' },
  { value: '2', label: 'Digital platforms' },
  { value: '4', label: 'Peer-reviewed journal papers' },
  { value: 'MSME', label: 'Udyam registered, Govt. of India' },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line" aria-labelledby="hero-title">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div className="hero-rise min-w-0">
            <Link
              to="/careers/engineering-internship"
              className="group mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-brand/25 bg-brand/5 py-1.5 pl-1.5 pr-4 text-sm font-semibold text-fg transition hover:border-brand/50"
            >
              <span className="rounded-full bg-brand px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-white">Internship</span>
              <span className="truncate"><span className="hidden sm:inline">Applications open for engineering students — </span>Apply now</span>
              <Icon name="arrowRight" className="h-4 w-4 shrink-0 text-brand transition group-hover:translate-x-0.5" />
            </Link>
            <h1 id="hero-title" className="text-[2.6rem] font-semibold leading-[1.05] sm:text-6xl lg:text-[4.1rem]">
              Engineering Intelligence.<br />
              <span className="text-brand">Empowering Innovation.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">
              We build intelligent digital solutions by combining Artificial Intelligence, advanced software engineering, scientific research and education technology.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink to="/solutions">Explore Our Solutions</ButtonLink>
              <ButtonLink to="/contact" variant="secondary" icon={null}>Start a Project</ButtonLink>
            </div>
          </div>
          <HeroIllustration />
        </div>
        <div className="relative border-t border-line bg-surface-2">
          <dl className="container-x grid grid-cols-2 gap-6 py-7 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-2xl font-semibold text-fg sm:text-3xl">{f.value}</dd>
                <dd className="mt-1 text-sm text-muted">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <PillarsSection />
      <TechnologySection />
      <ProductsSection />
      <SolutionsSection />
      <ResearchSection />
      <TrainingSection />

      {/* About strip with company video */}
      <Section labelledBy="about-title">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal mx-auto w-full max-w-[460px] lg:order-2"><HeroVideo /></div>
          <div className="reveal">
            <p className="eyebrow mb-4">About UKQAAI</p>
            <h2 id="about-title" className="text-3xl font-semibold sm:text-4xl">A research-driven technology company.</h2>
            <p className="mt-4 text-lg text-muted">
              {site.name} brings together applied AI, modern software engineering and scientific rigour. Founded by {site.leadership[0].name}, an AI researcher and educator with more than 16 years in higher education, we serve universities, schools, research organisations, startups and enterprises.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                'Udyam registered MSME — ' + site.registration.udyamNumber,
                'Based in Panruti, Tamil Nadu, serving clients across India and abroad',
                'Honest about maturity: every service is labelled available, in development or research',
              ].map((t) => <li key={t} className="flex gap-3 text-fg"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-brand" />{t}</li>)}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/about">About the company</ButtonLink>
              <ButtonLink to="/careers" variant="secondary" icon={null}>Careers</ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      <div className="border-t border-line" />
      <NewsSection />
      <CTASection title="Have a problem worth solving?" text="Tell us what you are working on. We will help you decide whether AI, software or research engineering is the right tool — and how to approach it." primary={{ label: 'Start a Project', to: '/contact' }} secondary={{ label: 'Organise a Workshop', to: '/training#organise' }} />
    </>
  )
}
