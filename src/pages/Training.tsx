import { Link } from 'react-router-dom'
import { PageHero } from '@/components/PageHero'
import { Icon } from '@/components/Icon'
import { ButtonLink, Section, SectionHeader } from '@/components/ui'
import { WorkshopForm } from '@/components/WorkshopForm'
import { programmes, trainingSteps } from '@/data/training'
import { posts } from '@/data/news'
import { PostCard } from '@/sections/Showcase'
import { site } from '@/config/site'

export default function Training() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Training', path: '/training' }]}
        eyebrow="Training & education"
        title="Hands-on training in AI and emerging technology."
        intro="Faculty development programmes, workshops, seminars and internships — designed by an AI researcher and educator with more than 16 years in higher education."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="#organise">Organise a Workshop</ButtonLink>
          <ButtonLink to="/careers/engineering-internship" variant="secondary" icon={null}>Student internships</ButtonLink>
        </div>
      </PageHero>

      <Section labelledBy="programmes-title">
        <SectionHeader id="programmes-title" eyebrow="Programmes" title="Programmes we offer" intro="Every programme is tailored to the audience and built around practical exercises. Online, on campus or hybrid." />
        <div className="stagger grid gap-6 md:grid-cols-2">
          {programmes.map((p) => (
            <article key={p.id} id={p.id} className="card reveal scroll-mt-32 p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand"><Icon name={p.icon} className="h-5 w-5" /></span>
                <div>
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="text-sm font-medium text-brand">{p.audience}</p>
                </div>
              </div>
              <p className="mt-4 text-muted">{p.description}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {p.topics.map((t) => <li key={t} className="flex gap-2 text-sm text-fg"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{t}</li>)}
              </ul>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-sm">
                <span className="inline-flex items-center gap-1.5 text-muted"><Icon name="clock" className="h-4 w-4" />{p.format}</span>
                {p.link && <Link to={p.link.to} className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">{p.link.label}<Icon name="arrowRight" className="h-4 w-4" /></Link>}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section labelledBy="how-title" className="section-tint border-y border-line">
        <SectionHeader id="how-title" eyebrow="How it works" title="From request to certificate" />
        <ol className="stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trainingSteps.map((s, i) => (
            <li key={s.title} className="card reveal p-6">
              <span className="font-display text-sm font-semibold text-brand">Step {i + 1}</span>
              <h3 className="mt-2 text-base font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      <section id="organise" aria-labelledby="organise-title" className="scroll-mt-32 py-20 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="reveal lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow mb-4">Organise a workshop</p>
            <h2 id="organise-title" className="text-3xl font-semibold">Plan a programme for your institution</h2>
            <p className="mt-4 text-muted">Send a few details and we will reply with a proposed syllabus, schedule and format.</p>
            <ul className="mt-6 space-y-3 text-sm text-muted">
              <li className="flex gap-3"><Icon name="users" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />Colleges, universities, schools and companies</li>
              <li className="flex gap-3"><Icon name="globe" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />Online across India and abroad, or on campus</li>
              <li className="flex gap-3"><Icon name="award" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />Participation certificates for every programme</li>
              <li className="flex gap-3"><Icon name="mail" className="mt-0.5 h-5 w-5 shrink-0 text-brand" /><a className="text-brand hover:underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a></li>
            </ul>
          </div>
          <WorkshopForm />
        </div>
      </section>

      <Section labelledBy="training-news" className="border-t border-line">
        <h2 id="training-news" className="reveal mb-8 text-2xl font-semibold">Training news</h2>
        <div className="stagger grid gap-5 md:grid-cols-3">
          {posts.filter((x) => x.category === 'Workshops & Training' || x.category === 'AI & Technology').slice(0, 3).map((x) => <PostCard key={x.slug} post={x} />)}
        </div>
      </Section>
    </>
  )
}
