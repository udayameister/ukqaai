import { Link, useParams } from 'react-router-dom'
import { PageHero } from '@/components/PageHero'
import { Icon } from '@/components/Icon'
import { ButtonLink, Section } from '@/components/ui'
import { CTASection } from '@/components/CTASection'
import { getSolution, solutions } from '@/data/solutions'
import { getTechnology } from '@/data/technologies'
import { getService } from '@/data/services'
import { getProduct } from '@/data/products'
import { ProductRow } from '@/sections/Showcase'
import NotFound from './NotFound'

export default function SolutionDetail() {
  const { slug = '' } = useParams()
  const s = getSolution(slug)
  if (!s) return <NotFound />
  const techs = s.technologies.map(getTechnology).filter((x) => !!x)
  const svcs = s.services.map(getService).filter((x) => !!x)
  const prods = (s.products ?? []).map(getProduct).filter((x) => !!x)
  return (
    <>
      <PageHero crumbs={[{ name: 'Solutions', path: '/solutions' }, { name: s.short, path: `/solutions/${s.slug}` }]} eyebrow="Solutions" title={s.title} intro={s.summary}>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="/contact">Start a Project</ButtonLink>
          <ButtonLink to="/solutions" variant="secondary" icon={null}>All solutions</ButtonLink>
        </div>
      </PageHero>
      <Section labelledBy="challenges">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="reveal">
            <h2 id="challenges" className="text-3xl font-semibold">The challenges</h2>
            <ul className="mt-6 space-y-3">{s.challenges.map((c) => <li key={c} className="flex gap-3 text-fg"><Icon name="alert" className="mt-1 h-4 w-4 shrink-0 text-amber-600" />{c}</li>)}</ul>
          </div>
          <div>
            <h2 className="reveal text-3xl font-semibold">How UKQAAI helps</h2>
            <div className="stagger mt-6 grid gap-5 sm:grid-cols-2">
              {s.approach.map((a) => (
                <div key={a.title} className="card reveal p-6">
                  <Icon name="check" className="h-5 w-5 text-brand" />
                  <h3 className="mt-3 text-base font-semibold">{a.title}</h3>
                  <p className="mt-2 text-sm text-muted">{a.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>
      <Section labelledBy="delivery" className="section-tint border-y border-line">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="reveal">
            <h2 id="delivery" className="text-2xl font-semibold">Technology</h2>
            <ul className="mt-5 grid gap-3">
              {techs.map((t) => t && <li key={t.slug}><Link to={`/technology/${t.slug}`} className="card card-hover flex items-center gap-3 p-4 font-semibold hover:text-brand"><Icon name={t.icon} className="h-5 w-5 text-brand" />{t.title}<Icon name="arrowRight" className="ml-auto h-4 w-4 text-brand" /></Link></li>)}
            </ul>
          </div>
          <div className="reveal">
            <h2 className="text-2xl font-semibold">Services</h2>
            <ul className="mt-5 grid gap-3">
              {svcs.map((v) => v && <li key={v.slug}><Link to={`/services/${v.slug}`} className="card card-hover flex items-center gap-3 p-4 font-semibold hover:text-brand"><Icon name={v.icon} className="h-5 w-5 text-brand" />{v.shortTitle}<Icon name="arrowRight" className="ml-auto h-4 w-4 text-brand" /></Link></li>)}
            </ul>
          </div>
        </div>
      </Section>
      {prods.length > 0 && (
        <Section labelledBy="sol-products">
          <h2 id="sol-products" className="mb-12 text-3xl font-semibold">Our platforms for this sector</h2>
          <div className="space-y-20">{prods.map((p, i) => p && <ProductRow key={p.id} product={p} reverse={i % 2 === 1} />)}</div>
        </Section>
      )}
      <Section labelledBy="other-sol" className="border-t border-line">
        <h2 id="other-sol" className="text-2xl font-semibold">Other industries</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {solutions.filter((x) => x.slug !== s.slug).map((x) => <li key={x.slug}><Link to={`/solutions/${x.slug}`} className="card card-hover flex items-center gap-3 p-4 text-sm font-semibold hover:text-brand"><Icon name={x.icon} className="h-5 w-5 text-brand" />{x.short}</Link></li>)}
        </ul>
      </Section>
      <CTASection />
    </>
  )
}
