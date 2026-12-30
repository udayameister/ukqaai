import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon, type IconName } from '@/components/Icon'
import { Badge, ButtonLink, Section, SectionHeader } from '@/components/ui'
import { TechVisual } from '@/components/TechVisual'
import { ProductBadge, ProductVisual } from '@/components/ProductVisual'
import { technologies } from '@/data/technologies'
import { solutions } from '@/data/solutions'
import { products, productStatusLabels, type Product } from '@/data/products'
import { publications, researchTopics, scholarProfile } from '@/data/research'
import { programmes } from '@/data/training'
import { formatPostDate, posts, type Post } from '@/data/news'

/* ------------------------------------------------------------------ */
/* Three business pillars                                              */
/* ------------------------------------------------------------------ */
export const pillars: { icon: IconName; title: string; text: string; to: string; cta: string }[] = [
  { icon: 'brain', title: 'AI and Software Engineering', text: 'Machine learning, generative AI, LLMs and AI agents, delivered through secure web platforms, SaaS products and APIs.', to: '/technology', cta: 'Explore technology' },
  { icon: 'microscope', title: 'Research and Scientific Innovation', text: 'Graph neural networks, medical imaging and physics-informed models, grounded in peer-reviewed research.', to: '/research', cta: 'See our research' },
  { icon: 'graduation', title: 'Education Technology and Digital Platforms', text: 'Recruitment platforms for educators, learning technology, and hands-on AI training for institutions.', to: '/products', cta: 'View our platforms' },
]

export function PillarsSection() {
  return (
    <Section labelledBy="pillars-title" className="!pt-16 !pb-16">
      <h2 id="pillars-title" className="sr-only">Our three business pillars</h2>
      <div className="stagger grid gap-5 md:grid-cols-3">
        {pillars.map((p, i) => (
          <Link key={p.title} to={p.to} className="card card-hover reveal group flex flex-col p-7">
            <span className="flex items-center justify-between">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand"><Icon name={p.icon} className="h-6 w-6" /></span>
              <span className="font-display text-sm font-semibold text-muted">0{i + 1}</span>
            </span>
            <h3 className="mt-6 text-xl font-semibold">{p.title}</h3>
            <p className="mt-3 flex-1 text-muted">{p.text}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">{p.cta}<Icon name="arrowRight" className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
          </Link>
        ))}
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/* Technology overview — tabs                                          */
/* ------------------------------------------------------------------ */
export function TechnologySection({ headingLevel = 'h2' }: { headingLevel?: 'h2' | 'h1' }) {
  const [active, setActive] = useState(0)
  const t = technologies[active]
  const H = headingLevel
  return (
    <Section labelledBy="tech-title" className="section-tint border-y border-line">
      <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">Technology</p>
          <H id="tech-title" className="text-3xl font-semibold sm:text-4xl">The technology behind our work.</H>
          <p className="mt-4 text-lg text-muted">Eight areas where we build, research and teach — from classical machine learning to AI agents and scientific computing.</p>
        </div>
        <ButtonLink to="/technology" variant="secondary">All technology</ButtonLink>
      </div>
      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <div role="tablist" aria-label="Technology areas" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {technologies.map((x, i) => (
            <button
              key={x.slug}
              id={`tab-${x.slug}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls="tech-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); const n = (i + 1) % technologies.length; setActive(n); document.getElementById(`tab-${technologies[n].slug}`)?.focus() }
                if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); const n = (i - 1 + technologies.length) % technologies.length; setActive(n); document.getElementById(`tab-${technologies[n].slug}`)?.focus() }
              }}
              className={`flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition lg:w-full ${i === active ? 'border-brand bg-surface text-brand shadow-sm' : 'border-transparent text-fg hover:bg-surface'}`}
            >
              <Icon name={x.icon} className="h-5 w-5 shrink-0" />
              {x.title}
            </button>
          ))}
        </div>
        <div id="tech-panel" role="tabpanel" aria-labelledby={`tab-${t.slug}`} className="card grid gap-8 p-6 sm:p-8 md:grid-cols-[1.1fr_1fr] md:items-center">
          <div>
            <h3 className="text-2xl font-semibold">{t.title}</h3>
            <p className="mt-3 text-muted">{t.description}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {t.capabilities.map((c) => (
                <li key={c.title} className="flex gap-2.5 text-sm"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand" /><span><span className="font-semibold text-fg">{c.title}</span></span></li>
              ))}
            </ul>
            <Link to={`/technology/${t.slug}`} className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">Learn more about {t.title}<Icon name="arrowRight" className="h-4 w-4" /></Link>
          </div>
          <TechVisual kind={t.visual} className="aspect-[16/10]" />
        </div>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/* Product showcase                                                    */
/* ------------------------------------------------------------------ */
export function ProductRow({ product, reverse = false }: { product: Product; reverse?: boolean }) {
  const live = product.status === 'live'
  return (
    <article className="reveal grid items-center gap-10 lg:grid-cols-2">
      <div className={reverse ? 'lg:order-2' : ''}><ProductVisual product={product} /></div>
      <div>
        <div className="flex items-center gap-4">
          <ProductBadge product={product} />
          <div>
            <h3 className="text-2xl font-semibold sm:text-3xl">{product.name}</h3>
            <Badge tone={live ? 'green' : 'amber'}>{productStatusLabels[product.status]}</Badge>
          </div>
        </div>
        <p className="mt-5 font-semibold text-fg">{product.tagline}</p>
        <p className="mt-3 text-muted">{product.description}</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {product.highlights.map((h) => <li key={h} className="flex gap-2.5 text-sm text-fg"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{h}</li>)}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to={`/products/${product.id}`} variant="secondary" icon="arrowRight">Learn More</ButtonLink>
          <ButtonLink to={product.url} external>{live ? 'Visit Platform' : 'Visit Website'}</ButtonLink>
        </div>
      </div>
    </article>
  )
}

export function ProductsSection() {
  return (
    <Section labelledBy="products-title">
      <SectionHeader id="products-title" eyebrow="Products & platforms" title="Digital platforms for education careers." intro="Our own products put our AI and software engineering in front of educators and institutions every day." />
      <div className="space-y-20">
        {products.map((p, i) => <ProductRow key={p.id} product={p} reverse={i % 2 === 1} />)}
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/* Industry solutions                                                  */
/* ------------------------------------------------------------------ */
export function SolutionsSection() {
  return (
    <Section labelledBy="solutions-title" className="section-tint border-y border-line">
      <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">Solutions by industry</p>
          <h2 id="solutions-title" className="text-3xl font-semibold sm:text-4xl">Built around the challenges of your sector.</h2>
        </div>
        <ButtonLink to="/solutions" variant="secondary">All solutions</ButtonLink>
      </div>
      <div className="stagger grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {solutions.map((s) => (
          <Link key={s.slug} to={`/solutions/${s.slug}`} className="card card-hover reveal group flex flex-col p-7">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand"><Icon name={s.icon} className="h-5 w-5" /></span>
            <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-muted">{s.summary}</p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted">Key challenge</p>
            <p className="mt-1 text-sm text-fg">{s.challenges[0]}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">How we help<Icon name="arrowRight" className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
          </Link>
        ))}
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/* Research                                                            */
/* ------------------------------------------------------------------ */
export function PublicationCard({ p }: { p: (typeof publications)[number] }) {
  return (
    <article className="card reveal flex flex-col p-6">
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
        <span className="rounded-full bg-brand/10 px-2.5 py-1 text-brand">{p.year}</span>
        <span className="text-muted">{p.type}</span>
      </div>
      <h3 className="mt-4 text-base font-semibold leading-snug">{p.title}</h3>
      <p className="mt-2 text-sm italic text-muted">{p.venue}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {p.topics.map((t) => <li key={t} className="rounded-md border border-line px-2 py-0.5 text-xs text-muted">{t}</li>)}
      </ul>
      <div className="mt-auto pt-5">
        {p.doi ? (
          <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
            DOI: {p.doi}<Icon name="arrowUpRight" className="h-3.5 w-3.5" /><span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          <a href={scholarProfile} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
            View on Google Scholar<Icon name="arrowUpRight" className="h-3.5 w-3.5" /><span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  )
}

export function ResearchSection() {
  return (
    <Section labelledBy="research-title">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div className="reveal">
          <p className="eyebrow mb-4">Research & innovation</p>
          <h2 id="research-title" className="text-3xl font-semibold sm:text-4xl">Research that turns into reliable technology.</h2>
          <p className="mt-4 text-lg text-muted">Our work in brain connectomics, graph neural networks and scientific machine learning is published in peer-reviewed journals — and shapes how we build every system.</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {researchTopics.map((t) => <li key={t.title} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-fg"><Icon name={t.icon} className="h-4 w-4 text-brand" />{t.title}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/research">Explore research</ButtonLink>
            <ButtonLink to="/research#collaborate" variant="secondary" icon={null}>Collaborate with us</ButtonLink>
          </div>
        </div>
        <div className="stagger grid gap-5 sm:grid-cols-2">
          {publications.filter((p) => p.doi).slice(0, 4).map((p) => <PublicationCard key={p.title} p={p} />)}
        </div>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/* Training                                                            */
/* ------------------------------------------------------------------ */
export function TrainingSection() {
  return (
    <Section labelledBy="training-title" className="section-tint border-y border-line">
      <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">Training & education</p>
          <h2 id="training-title" className="text-3xl font-semibold sm:text-4xl">Hands-on programmes for faculty, professionals and students.</h2>
        </div>
        <ButtonLink to="/training#organise">Organise a Workshop</ButtonLink>
      </div>
      <div className="stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {programmes.map((p) => (
          <Link key={p.id} to={p.link?.to ?? `/training#${p.id}`} className="card card-hover reveal group flex flex-col p-6">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand"><Icon name={p.icon} className="h-5 w-5" /></span>
            <h3 className="mt-4 text-base font-semibold">{p.title}</h3>
            <p className="mt-1 text-xs font-medium text-brand">{p.audience}</p>
            <p className="mt-3 text-sm text-muted">{p.description}</p>
          </Link>
        ))}
        <Link to="/training#organise" className="reveal flex flex-col justify-center rounded-2xl bg-[var(--cta-bg)] p-6 text-white">
          <Icon name="calendar" className="h-6 w-6 text-[var(--bar-icon)]" />
          <h3 className="mt-4 text-base font-semibold !text-white">Plan a programme for your institution</h3>
          <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--bar-icon)]">Organise a Workshop<Icon name="arrowRight" className="h-4 w-4" /></span>
        </Link>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/* News                                                                */
/* ------------------------------------------------------------------ */
export function PostCard({ post }: { post: Post }) {
  return (
    <Link to={`/news/${post.slug}`} className="card card-hover reveal group flex flex-col p-6">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full bg-brand/10 px-2.5 py-1 font-semibold text-brand">{post.category}</span>
        <time dateTime={post.dateLabel ? undefined : post.date} className="text-muted">{formatPostDate(post)}</time>
      </div>
      <h3 className="mt-4 text-lg font-semibold leading-snug group-hover:text-brand">{post.title}</h3>
      <p className="mt-3 flex-1 text-sm text-muted">{post.excerpt}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">Read more<Icon name="arrowRight" className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
    </Link>
  )
}

export function NewsSection({ count = 3 }: { count?: number }) {
  return (
    <Section labelledBy="news-title">
      <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">Latest news & insights</p>
          <h2 id="news-title" className="text-3xl font-semibold sm:text-4xl">Updates from UKQAAI.</h2>
        </div>
        <ButtonLink to="/news" variant="secondary">All news & insights</ButtonLink>
      </div>
      <div className="stagger grid gap-5 md:grid-cols-3">
        {posts.slice(0, count).map((p) => <PostCard key={p.slug} post={p} />)}
      </div>
    </Section>
  )
}
