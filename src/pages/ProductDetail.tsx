import { useParams } from 'react-router-dom'
import { PageHero } from '@/components/PageHero'
import { Icon } from '@/components/Icon'
import { Badge, ButtonLink, Section } from '@/components/ui'
import { CTASection } from '@/components/CTASection'
import { ProductBadge, ProductVisual } from '@/components/ProductVisual'
import { getProduct, productStatusLabels } from '@/data/products'
import NotFound from './NotFound'

export default function ProductDetail() {
  const { slug = '' } = useParams()
  const p = getProduct(slug)
  if (!p) return <NotFound />
  const live = p.status === 'live'
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Products', path: '/products' }, { name: p.name, path: `/products/${p.id}` }]}
        eyebrow="Product"
        title={<span className="inline-flex flex-wrap items-center gap-4"><ProductBadge product={p} className="h-14 w-14 text-lg" />{p.name}</span>}
        intro={p.tagline}
        aside={<ProductVisual product={p} />}
      >
        <div className="mt-5"><Badge tone={live ? 'green' : 'amber'}>{productStatusLabels[p.status]}</Badge></div>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to={p.url} external>{live ? 'Visit Platform' : 'Visit Website'}</ButtonLink>
          <ButtonLink to="/contact" variant="secondary" icon={null}>Talk to us</ButtonLink>
        </div>
      </PageHero>
      <Section labelledBy="about-product">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="reveal">
            <h2 id="about-product" className="text-3xl font-semibold">About {p.name}</h2>
            <p className="mt-4 text-lg text-muted">{p.description}</p>
            <h3 className="mt-10 text-lg font-semibold">Built for</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.audience.map((a) => <li key={a} className="rounded-full border border-line bg-surface-2 px-3 py-1.5 text-sm">{a}</li>)}
            </ul>
          </div>
          <div className="stagger grid gap-5 sm:grid-cols-2">
            {p.features.map((f) => (
              <div key={f.title} className="card reveal p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand"><Icon name={f.icon} className="h-5 w-5" /></span>
                <h3 className="mt-4 text-base font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <CTASection title={live ? `Try ${p.name} today` : `${p.name} is coming soon`} text={live ? 'Create an account on the platform, or contact us about institutional use.' : 'The platform is in development. Contact us to be notified at launch or to discuss early access for your school.'} primary={{ label: live ? 'Visit Platform' : 'Contact us', to: live ? p.url : '/contact' }} secondary={{ label: 'All products', to: '/products' }} />
    </>
  )
}
