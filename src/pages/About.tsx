import { PageHero } from '@/components/PageHero'
import { CTASection } from '@/components/CTASection'
import { Icon, type IconName } from '@/components/Icon'
import { CheckList, IconTile, Section, SectionHeader } from '@/components/ui'
import { getPageMeta } from '@/data/pages'
import { site } from '@/config/site'
import { Link } from 'react-router-dom'
import { ButtonLink } from '@/components/ui'
import { PillarsSection } from '@/sections/Showcase'
import { technologies } from '@/data/technologies'
import { mapsLink } from '@/components/OfficeMap'

const approach: { icon: IconName; title: string; text: string }[] = [
  { icon: 'compass', title: 'Understand first', text: 'We invest time in the problem, the people affected and the data available before proposing technology.' },
  { icon: 'workflow', title: 'Deliver iteratively', text: 'Small, reviewable increments keep risk low and let priorities change as we learn.' },
  { icon: 'gauge', title: 'Measure what matters', text: 'Each project has explicit success measures that we track and report honestly.' },
  { icon: 'book', title: 'Document and hand over', text: 'Clear documentation and knowledge transfer so you are never dependent on us.' },
]

const ethics = [
  'Human oversight for consequential decisions — AI assists, people decide.',
  'Transparency about how systems work, what data they use and their known limitations.',
  'Privacy by design: collect the minimum data needed and protect it properly.',
  'Testing for bias and failure modes before deployment, and monitoring afterwards.',
  'No claims beyond the evidence — research results are reported as research.',
]

export default function About() {
  const m = getPageMeta('/about')
  return (
    <>
      <PageHero crumbs={m.crumbs} eyebrow="About us" title={<>Intelligent technology, <span className="text-brand">responsibly built.</span></>} intro={`${site.name} is a technology company working across artificial intelligence, software engineering, education technology and scientific research.`} />

      <Section labelledBy="overview-title">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="reveal">
            <p className="eyebrow mb-4">Company overview</p>
            <h2 id="overview-title" className="text-3xl font-semibold">From research lab to real-world product.</h2>
            <p className="mt-5 text-lg text-muted">
              We started where research meets practice: years of work on deep learning for brain imaging, and years in classrooms and academic administration. That combination shapes everything we do — careful methods, practical software and a deep respect for the people who use it.
            </p>
            <p className="mt-4 text-muted">
              Our first product, AcadexMatch, helps academics and institutions find each other. Alongside our own platforms, we work with organisations on AI, software and research engineering projects.
            </p>
          </div>
          <div className="grid gap-5">
            <div className="card reveal p-7">
              <div className="flex items-center gap-3"><IconTile name="target" /><h3 className="text-xl font-semibold">Our vision</h3></div>
              <p className="mt-4 text-muted">To empower businesses, educational institutions, researchers and individuals through accessible, intelligent and responsible technology.</p>
            </div>
            <div className="card reveal p-7">
              <div className="flex items-center gap-3"><IconTile name="rocket" /><h3 className="text-xl font-semibold">Our mission</h3></div>
              <p className="mt-4 text-muted">To transform complex challenges into practical solutions through artificial intelligence, software engineering, research innovation and emerging technologies.</p>
            </div>
          </div>
        </div>
      </Section>

      <Section labelledBy="approach-title" className="border-y border-line bg-surface/50">
        <SectionHeader id="approach-title" eyebrow="Our approach" title="How we turn ideas into dependable systems." />
        <div className="stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((a) => (
            <div key={a.title} className="card reveal p-6">
              <Icon name={a.icon} className="h-6 w-6 text-brand" />
              <h3 className="mt-4 text-lg font-semibold">{a.title}</h3>
              <p className="mt-2 text-sm text-muted">{a.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section labelledBy="innovation-title">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="reveal">
            <p className="eyebrow mb-4">Innovation philosophy</p>
            <h2 id="innovation-title" className="text-3xl font-semibold">Curious about the frontier. Careful about claims.</h2>
            <p className="mt-5 text-muted">
              We explore emerging areas such as physics-informed learning and quantum computing because tomorrow’s solutions start as today’s research. But we only call something a product when it is ready, and we label research as research.
            </p>
          </div>
          <div className="reveal">
            <p className="eyebrow mb-4">Research-driven development</p>
            <h2 className="text-3xl font-semibold">Evidence before features.</h2>
            <p className="mt-5 text-muted">
              Our development practice borrows from scientific method: state the hypothesis, establish a baseline, test properly and report results truthfully — including when something does not work.
            </p>
          </div>
        </div>
      </Section>

      <Section labelledBy="leadership-title" className="border-y border-line bg-surface/50">
        <SectionHeader id="leadership-title" eyebrow="Leadership" title="Meet our Founder & CEO" />
        <div className="grid gap-6 lg:max-w-4xl">
          {site.leadership.map((p) => (
            <article key={p.name} className="card reveal grid gap-8 p-7 sm:p-8 md:grid-cols-[240px_1fr]">
              <div>
                {p.photo ? (
                  <picture>
                    <source srcSet={p.photo.replace(/\.jpe?g$/, '.webp')} type="image/webp" />
                    <img src={p.photo} alt={`${p.name}, ${p.role} of ${site.name}`} width={436} height={447} loading="lazy" decoding="async" className="aspect-[4/5] w-full max-w-[280px] rounded-2xl border border-line object-cover object-top shadow-xl shadow-black/20" />
                  </picture>
                ) : (
                  <span className="bg-brand-gradient inline-flex h-16 w-16 items-center justify-center rounded-2xl font-display text-xl font-bold text-white" aria-hidden="true">
                    {p.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                  </span>
                )}
              </div>
              <div>
                <h3 className="text-2xl font-semibold">{p.name}</h3>
                <p className="mt-1 font-display text-sm font-semibold uppercase tracking-wider text-brand">{p.role}</p>
              <p className="mt-5 text-muted">{p.bio}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.focus.map((f) => <li key={f} className="rounded-full border border-line bg-surface-2 px-3 py-1 text-sm">{f}</li>)}
              </ul>
              {p.highlights.length > 0 && (
                <>
                  <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-muted">Awards & certifications</h4>
                  <div className="mt-3"><CheckList items={p.highlights} /></div>
                </>
              )}
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                {p.links.map((l) => (
                  <li key={l.url}>
                    <a href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                      {l.label} <Icon name="arrowUpRight" className="h-4 w-4" /><span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section labelledBy="registration-title" id="registration" className="scroll-mt-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="reveal">
            <p className="eyebrow mb-4">Company registration</p>
            <h2 id="registration-title" className="text-3xl font-semibold">A registered MSME, Government of India.</h2>
            <p className="mt-5 text-muted">
              {site.legalName} is registered under Udyam with the {site.registration.authority}, as a {site.registration.enterpriseType.toLowerCase()} providing services.
            </p>
            <p className="mt-4 text-sm text-muted">
              Anyone can check our registration on the official{' '}
              <a href={site.registration.verifyUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">
                Udyam Registration portal<span className="sr-only"> (opens in a new tab)</span>
              </a>
              : choose <span className="font-semibold text-fg">Print/Verify → Verify Udyam Registration Number</span> and enter{' '}
              <span className="font-semibold text-fg">{site.registration.udyamNumber}</span>.
            </p>
          </div>
          <div className="card reveal p-7">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-brand"><Icon name="shield" className="h-5 w-5" /></span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Udyam Registration Number</p>
                <p className="font-display text-xl font-semibold tracking-wide text-fg">{site.registration.udyamNumber}</p>
              </div>
            </div>
            <dl className="mt-6 divide-y divide-line text-sm">
              {[
                ['Name of enterprise', site.legalName],
                ['Constitution', site.registration.constitution],
                ['Enterprise type', `${site.registration.enterpriseType} (${site.registration.classificationYear})`],
                ['Major activity', site.registration.majorActivity],
                ['Date of Udyam registration', site.registration.registeredOn],
                ['Registered office', site.registration.registeredOffice],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-1 py-3 sm:grid-cols-[13rem_1fr]">
                  <dt className="font-semibold text-fg">{k}</dt>
                  <dd className="text-muted">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted">Registered activities</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {site.registration.activities.map((a) => (
                <li key={a} className="flex gap-2 text-sm text-muted"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section labelledBy="ethics-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="reveal">
            <p className="eyebrow mb-4">Ethics & responsible AI</p>
            <h2 id="ethics-title" className="text-3xl font-semibold">Principles we hold ourselves to.</h2>
            <p className="mt-5 text-muted">Responsible AI is not a compliance checkbox for us. It is part of building systems people can trust.</p>
          </div>
          <div className="card reveal p-7"><CheckList items={ethics} /></div>
        </div>
      </Section>

      <div className="border-t border-line" />
      <PillarsSection />

      <Section labelledBy="capabilities-title" className="section-tint border-y border-line">
        <SectionHeader id="capabilities-title" eyebrow="Company capabilities" title="What we can do for you" intro="Eight technology areas, delivered through software engineering, research and training." />
        <ul className="stagger grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {technologies.map((t) => (
            <li key={t.slug} className="reveal"><Link to={`/technology/${t.slug}`} className="card card-hover flex h-full items-start gap-3 p-5"><Icon name={t.icon} className="mt-0.5 h-5 w-5 shrink-0 text-brand" /><span><span className="block font-semibold">{t.title}</span><span className="mt-1 block text-sm text-muted">{t.summary}</span></span></Link></li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="rnd-title">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="reveal">
            <p className="eyebrow mb-4">Research & development</p>
            <h2 id="rnd-title" className="text-3xl font-semibold">Research is part of how we work.</h2>
            <p className="mt-4 text-lg text-muted">Our R&D focuses on graph neural networks for brain connectome analysis, medical imaging, physics-informed neural networks and scientific machine learning. Methods that prove themselves in peer-reviewed research inform the systems we build for clients and our own platforms.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/research">Research & publications</ButtonLink>
              <ButtonLink to="/research#collaborate" variant="secondary" icon={null}>Propose a research topic</ButtonLink>
            </div>
          </div>
          <div className="reveal">
            <p className="eyebrow mb-4">Business partnerships</p>
            <h2 className="text-3xl font-semibold">Ways to work with us</h2>
            <ul className="mt-6 space-y-4">
              {[
                ['handshake', 'Technology partnerships', 'Joint development of AI and software solutions with companies and product teams.'],
                ['graduation', 'Academic partnerships', 'FDPs, workshops, internships and research collaboration with colleges and universities.'],
                ['microscope', 'Research collaboration', 'Joint studies, publications and research software with labs, hospitals and institutes.'],
                ['users', 'Institutional HR partnerships', 'Faculty recruitment and HR support for institutions in India and abroad.'],
              ].map(([icon, title, text]) => (
                <li key={title} className="flex gap-4"><span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand"><Icon name={icon as IconName} className="h-5 w-5" /></span><span><span className="block font-semibold">{title}</span><span className="mt-0.5 block text-sm text-muted">{text}</span></span></li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section labelledBy="contact-info-title" className="section-tint border-y border-line">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-center">
          <div className="reveal">
            <p className="eyebrow mb-4">Contact information</p>
            <h2 id="contact-info-title" className="text-3xl font-semibold">Get in touch</h2>
          </div>
          <div className="reveal grid gap-4 sm:grid-cols-3">
            <a href={`mailto:${site.contact.email}`} className="card card-hover p-5"><Icon name="mail" className="h-5 w-5 text-brand" /><span className="mt-3 block text-sm text-muted">Email</span><span className="block font-semibold">{site.contact.email}</span></a>
            <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="card card-hover p-5"><Icon name="mapPin" className="h-5 w-5 text-brand" /><span className="mt-3 block text-sm text-muted">Location</span><span className="block font-semibold">Panruti, Tamil Nadu, India</span><span className="sr-only"> (opens Google Maps in a new tab)</span></a>
            <Link to="/contact" className="card card-hover p-5"><Icon name="send" className="h-5 w-5 text-brand" /><span className="mt-3 block text-sm text-muted">Online</span><span className="block font-semibold">Contact form</span></Link>
          </div>
        </div>
      </Section>

      <CTASection title="Let's build something meaningful." />
    </>
  )
}
