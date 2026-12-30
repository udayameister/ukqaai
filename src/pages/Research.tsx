import { PageHero } from '@/components/PageHero'
import { CTASection } from '@/components/CTASection'
import { Icon } from '@/components/Icon'
import { IconTile, Section, SectionHeader } from '@/components/ui'
import { CollaborationForm } from '@/components/CollaborationForm'
import { getPageMeta } from '@/data/pages'
import { publications, researchTopics, scholarProfile } from '@/data/research'
import { PostCard, PublicationCard } from '@/sections/Showcase'
import { posts } from '@/data/news'

export default function Research() {
  const m = getPageMeta('/research')
  return (
    <>
      <PageHero crumbs={m.crumbs} eyebrow="Research & innovation" title={<>Research and <span className="text-brand">scientific innovation</span>.</>} intro="From brain connectome mapping to physics-informed neural networks, we investigate methods at the edge of AI — and carry forward only what holds up under rigorous evaluation.">
        <div className="mt-8 flex flex-wrap gap-3"><a href="#collaborate" className="bg-brand-gradient inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white">Propose a research topic <Icon name="arrowRight" className="h-4 w-4" /></a><a href="#publications" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-5 text-sm font-semibold text-fg hover:border-brand/50">Publications</a></div>
      </PageHero>

      <Section labelledBy="areas-title" id="topics" className="scroll-mt-32">
        <SectionHeader id="areas-title" eyebrow="Research topics" title="What we work on" intro="Our research programme grows out of our founder’s doctoral work on graph neural networks and deep learning for neuroimaging." />
        <div className="stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {researchTopics.map((a) => (
            <div key={a.title} className="card reveal p-6">
              <IconTile name={a.icon} />
              <h3 className="mt-5 text-base font-semibold">{a.title}</h3>
              <p className="mt-2 text-sm text-muted">{a.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section labelledBy="pubs-title" id="publications" className="section-tint scroll-mt-32 border-y border-line">
        <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Peer-reviewed work</p>
            <h2 id="pubs-title" className="text-3xl font-semibold sm:text-4xl">Publications</h2>
            <p className="mt-4 text-muted">Peer-reviewed publications by our Founder & CEO, Udayakumar Palanivelu, on graph neural networks and deep learning for brain connectome analysis.</p>
          </div>
          <a href={scholarProfile} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">
            Google Scholar profile <Icon name="arrowUpRight" className="h-4 w-4" /><span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <div className="stagger grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {publications.map((p) => <PublicationCard key={p.title} p={p} />)}
        </div>
      </Section>

      <Section labelledBy="research-news">
        <h2 id="research-news" className="reveal mb-8 text-2xl font-semibold">Research news</h2>
        <div className="stagger grid gap-5 md:grid-cols-3">
          {posts.filter((x) => x.category === 'Research' || x.category === 'Publications').slice(0, 3).map((x) => <PostCard key={x.slug} post={x} />)}
        </div>
      </Section>

      <section id="collaborate" aria-labelledby="collab-title" className="scroll-mt-32 border-t border-line py-20 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="reveal lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow mb-4">Research collaboration</p>
            <h2 id="collab-title" className="text-3xl font-semibold">Propose a new research topic</h2>
            <p className="mt-4 text-muted">We welcome collaboration with universities, hospitals and research groups on AI for neuroimaging, scientific machine learning and research software.</p>
            <ul className="mt-6 space-y-3 text-sm text-muted">
              <li className="flex gap-3"><Icon name="handshake" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />Joint research, co-authored publications and grant proposals</li>
              <li className="flex gap-3"><Icon name="graduation" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />Student research projects and mentoring</li>
              <li className="flex gap-3"><Icon name="code" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />Research software, data pipelines and model development</li>
              <li className="flex gap-3"><Icon name="lock" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />Sensitive data is discussed and shared only under a proper agreement</li>
            </ul>
          </div>
          <CollaborationForm />
        </div>
      </section>

      <CTASection />
    </>
  )
}
