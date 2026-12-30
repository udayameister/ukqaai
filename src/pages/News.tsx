import { useEffect, useState } from 'react'
import { PageHero } from '@/components/PageHero'
import { Section } from '@/components/ui'
import { PostCard } from '@/sections/Showcase'
import { postCategories, posts, type PostCategory } from '@/data/news'

export default function News() {
  const [cat, setCat] = useState<PostCategory | 'All'>('All')
  // Read ?category= after hydration so the prerendered HTML stays identical.
  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get('category')
    if (c && (postCategories as string[]).includes(c)) setCat(c as PostCategory)
  }, [])
  const choose = (c: PostCategory | 'All') => {
    setCat(c)
    const url = new URL(window.location.href)
    if (c === 'All') url.searchParams.delete('category'); else url.searchParams.set('category', c)
    window.history.replaceState(window.history.state, '', url)
  }
  const shown = cat === 'All' ? posts : posts.filter((p) => p.category === cat)
  const used = postCategories.filter((c) => posts.some((p) => p.category === c))
  return (
    <>
      <PageHero crumbs={[{ name: 'News & insights', path: '/news' }]} eyebrow="News & insights" title="News, research updates and insights." intro="Company news, publication announcements, product updates, workshop announcements and articles on AI and technology." />
      <Section labelledBy="news-list">
        <h2 id="news-list" className="sr-only">All posts</h2>
        <div role="group" aria-label="Filter by category" className="mb-10 flex flex-wrap gap-2">
          {(['All', ...used] as const).map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => choose(c)} className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${cat === c ? 'border-brand bg-brand text-white' : 'border-line bg-surface text-fg hover:border-brand/50'}`}>{c}</button>
          ))}
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {shown.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </Section>
    </>
  )
}
