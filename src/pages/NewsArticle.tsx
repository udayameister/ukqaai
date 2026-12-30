import { Link, useParams } from 'react-router-dom'
import { PageHero } from '@/components/PageHero'
import { Icon } from '@/components/Icon'
import { Section } from '@/components/ui'
import { PostCard } from '@/sections/Showcase'
import { formatPostDate, getPost, posts, type Block } from '@/data/news'
import NotFound from './NotFound'

function Render({ b }: { b: Block }) {
  if (b.type === 'h2') return <h2 className="mt-10 text-2xl font-semibold">{b.text}</h2>
  if (b.type === 'ul') return <ul className="mt-4 space-y-2">{b.items.map((i) => <li key={i} className="flex gap-3 text-lg text-fg"><Icon name="check" className="mt-1.5 h-4 w-4 shrink-0 text-brand" />{i}</li>)}</ul>
  if (b.type === 'link') {
    const external = /^https?:/.test(b.href)
    return (
      <p className="mt-6">
        {external
          ? <a href={b.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">{b.text}<Icon name="arrowUpRight" className="h-4 w-4" /><span className="sr-only"> (opens in a new tab)</span></a>
          : <Link to={b.href} className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">{b.text}<Icon name="arrowRight" className="h-4 w-4" /></Link>}
      </p>
    )
  }
  return <p className="mt-4 text-lg leading-relaxed text-fg/90">{b.text}</p>
}

export default function NewsArticle() {
  const { slug = '' } = useParams()
  const post = getPost(slug)
  if (!post) return <NotFound />
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3)
  return (
    <>
      <PageHero crumbs={[{ name: 'News & insights', path: '/news' }, { name: post.category, path: `/news/${post.slug}` }]} eyebrow={post.category} title={post.title} intro={post.excerpt}>
        <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5"><Icon name="calendar" className="h-4 w-4" /><time dateTime={post.dateLabel ? undefined : post.date}>{formatPostDate(post)}</time></span>
          <span className="inline-flex items-center gap-1.5"><Icon name="users" className="h-4 w-4" />{post.author}</span>
        </p>
      </PageHero>
      <Section labelledBy="article">
        <article aria-labelledby="article" className="mx-auto max-w-3xl">
          <h2 id="article" className="sr-only">{post.title}</h2>
          {post.body.map((b, i) => <Render key={i} b={b} />)}
          <p className="mt-12 border-t border-line pt-6"><Link to="/news" className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline"><Icon name="arrowRight" className="h-4 w-4 rotate-180" />All news & insights</Link></p>
        </article>
      </Section>
      <Section labelledBy="more-news" className="section-tint border-t border-line">
        <h2 id="more-news" className="mb-8 text-2xl font-semibold">More from UKQAAI</h2>
        <div className="grid gap-5 md:grid-cols-3">{more.map((p) => <PostCard key={p.slug} post={p} />)}</div>
      </Section>
    </>
  )
}
