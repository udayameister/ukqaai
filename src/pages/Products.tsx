import { PageHero } from '@/components/PageHero'
import { Section } from '@/components/ui'
import { CTASection } from '@/components/CTASection'
import { ProductRow } from '@/sections/Showcase'
import { products } from '@/data/products'

export default function Products() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Products', path: '/products' }]}
        eyebrow="Products & platforms"
        title="Digital platforms for education careers."
        intro="We build and run our own platforms. They connect educators with the institutions that need them, using AI and modern software engineering."
      />
      <Section labelledBy="product-list">
        <h2 id="product-list" className="sr-only">Our products</h2>
        <div className="space-y-24">
          {products.map((p, i) => <ProductRow key={p.id} product={p} reverse={i % 2 === 1} />)}
        </div>
      </Section>
      <CTASection title="Want a platform like this for your organisation?" text="We design and build recruitment, learning and institutional platforms — secure, fast and ready to grow." primary={{ label: 'Start a Project', to: '/contact' }} secondary={{ label: 'Software engineering', to: '/technology/software-engineering' }} />
    </>
  )
}
