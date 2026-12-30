import { site } from '@/config/site'
import type { PageMeta } from '@/data/pages'
import { services } from '@/data/services'
import { products } from '@/data/products'
import { openJobs } from '@/data/careers'
import { trackPlans, scheduleFacts } from '@/data/internshipSchedule'
import { technologies } from '@/data/technologies'
import { solutions } from '@/data/solutions'
import { posts } from '@/data/news'
import { programmes } from '@/data/training'
import { publications } from '@/data/research'

/** Public URL for a route — trailing slash to match GitHub Pages folder URLs. */
export const absoluteUrl = (path: string) => `${site.url}${path === '/' ? '/' : `${path}/`}`

/** Page title with the brand; uses the short brand when the full one would push it past ~60 characters (Google's display limit). */
export const pageTitle = (m: PageMeta) => {
  if (m.fullTitle) return m.title
  const full = `${m.title} | ${site.name}`
  return full.length <= 60 ? full : `${m.title} | ${site.shortName}`
}

const organization = {
  '@type': 'Organization',
  '@id': `${site.url}/#organization`,
  name: site.name,
  legalName: site.legalName,
  foundingDate: site.registration.establishedIso,
  identifier: { '@type': 'PropertyValue', propertyID: 'Udyam Registration Number (MSME, Government of India)', value: site.registration.udyamNumber },
  url: `${site.url}/`,
  logo: `${site.url}/images/logo-512.png`,
  description: site.description,
  email: site.contact.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.contact.addressParts.locality,
    addressRegion: site.contact.addressParts.region,
    postalCode: site.contact.addressParts.postalCode,
    addressCountry: site.contact.addressParts.country,
  },
  areaServed: 'Worldwide',
  sameAs: site.social.map((s) => s.url).filter(Boolean),
  slogan: 'Quantum and AI solution for everything',
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer service', email: site.contact.email, areaServed: ['IN', 'Worldwide'], availableLanguage: ['English', 'Tamil'] }],
  knowsAbout: ['Artificial intelligence', 'Machine learning', 'Generative AI', 'Software development', 'SaaS', 'EdTech', 'Research software', 'Medical imaging', 'Graph neural networks', 'Internet of Things', 'Quantum computing', 'Faculty development programmes', 'Faculty recruitment'],
  founder: { '@id': `${site.url}/#founder` },
  owns: products.filter((p) => p.status === 'live').map((p) => ({ '@type': 'WebSite', name: p.name, url: p.url })),
}

const founder = site.leadership[0]
const founderLd = {
  '@type': 'Person',
  '@id': `${site.url}/#founder`,
  name: founder.name,
  jobTitle: founder.role,
  worksFor: { '@id': `${site.url}/#organization` },
  image: `${site.url}${founder.photo}`,
  sameAs: founder.links.map((l) => l.url),
}

export function structuredData(m: PageMeta) {
  const graph: Record<string, unknown>[] = [organization]
  if (m.path === '/' || m.path === '/about') graph.push(founderLd)
  if (m.path === '/') {
    graph.push({
      '@type': 'VideoObject',
      name: 'UKQAAI Technologies — company introduction',
      description: 'A 30-second introduction to UKQAAI Technologies: AI and machine learning, software and SaaS, EdTech, research computing, training and FDPs, HR services for faculty, IoT and quantum R&D, and our platforms AcadexMatch and TheSchoolTeacher.',
      thumbnailUrl: [`${site.url}/media/ukqaai-promo-poster.jpg`],
      contentUrl: `${site.url}/media/ukqaai-promo.mp4`,
      uploadDate: '2026-12-07T12:00:00+05:30',
      duration: 'PT30S',
      publisher: { '@id': `${site.url}/#organization` },
    })
  }
  if (m.path === '/about') graph.push({ '@type': 'AboutPage', url: absoluteUrl(m.path), name: m.title, about: { '@id': `${site.url}/#organization` } })
  if (m.path === '/contact') graph.push({ '@type': 'ContactPage', url: absoluteUrl(m.path), name: m.title, about: { '@id': `${site.url}/#organization` } })
  if (m.path === '/products') {
    graph.push({
      '@type': 'ItemList',
      name: 'UKQAAI platforms',
      itemListElement: products.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'SoftwareApplication',
          name: p.name,
          description: p.tagline,
          url: p.url,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          publisher: { '@id': `${site.url}/#organization` },
        },
      })),
    })
  }
  if (m.path.endsWith('/schedule')) {
    graph.push({
      '@type': 'Course',
      name: '90-Day Engineering Internship Programme',
      description: `A ${scheduleFacts.totalDays}-day, ${scheduleFacts.totalWeeks}-week remote internship with tracks in ${trackPlans.map((t) => t.short).join(', ')}: foundations, a six-week track syllabus, a guided project and a final review.`,
      provider: { '@id': `${site.url}/#organization` },
      url: absoluteUrl(m.path),
      inLanguage: 'en',
      educationalLevel: 'Undergraduate engineering students',
      teaches: trackPlans.map((t) => t.title),
      hasCourseInstance: [{ '@type': 'CourseInstance', courseMode: 'online', courseWorkload: 'P90D', instructor: { '@id': `${site.url}/#founder` } }],
    })
  }
  if (m.path === '/') {
    graph.push({
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      publisher: { '@id': `${site.url}/#organization` },
      inLanguage: 'en',
    })
  }
  if (m.crumbs?.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [{ name: 'Home', path: '/' }, ...m.crumbs].map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: absoluteUrl(c.path),
      })),
    })
  }
  const svc = services.find((s) => `/services/${s.slug}` === m.path)
  if (svc && svc.status !== 'research') {
    graph.push({
      '@type': 'Service',
      name: svc.title,
      description: svc.seoDescription,
      provider: { '@id': `${site.url}/#organization` },
      areaServed: 'Worldwide',
      url: absoluteUrl(m.path),
    })
  }
  const job = openJobs.find((j) => `/careers/${j.slug}` === m.path)
  if (job) {
    graph.push({
      '@type': 'JobPosting',
      title: job.title,
      description: `<p>${job.about}</p><p>Duration: ${job.duration}. ${job.commitment}.</p><ul>${job.eligibility.map((e) => `<li>${e}</li>`).join('')}</ul>`,
      datePosted: job.datePosted,
      ...(job.applyBy ? { validThrough: job.applyBy } : {}),
      employmentType: job.employmentType,
      hiringOrganization: { '@type': 'Organization', name: site.name, sameAs: `${site.url}/`, logo: `${site.url}/images/logo-512.png` },
      ...(job.remote
        ? { jobLocationType: 'TELECOMMUTE', applicantLocationRequirements: { '@type': 'Country', name: 'India' } }
        : {}),
      directApply: true,
      url: absoluteUrl(m.path),
    })
  }
  const page = absoluteUrl(m.path)
  const org = { '@id': `${site.url}/#organization` }
  const founderRef = { '@id': `${site.url}/#founder` }
  const tech = technologies.find((t) => `/technology/${t.slug}` === m.path)
  if (tech) graph.push({ '@type': 'Service', name: tech.title, serviceType: tech.title, description: tech.seoDescription, provider: org, areaServed: 'Worldwide', url: page })
  const sol = solutions.find((x) => `/solutions/${x.slug}` === m.path)
  if (sol) graph.push({ '@type': 'Service', name: `${sol.title} solutions`, serviceType: sol.title, description: sol.seoDescription, provider: org, areaServed: 'Worldwide', url: page })
  if (m.path === '/technology' || m.path === '/solutions') {
    const list = m.path === '/technology' ? technologies.map((t) => ({ n: t.title, u: `/technology/${t.slug}` })) : solutions.map((x) => ({ n: x.title, u: `/solutions/${x.slug}` }))
    graph.push({ '@type': 'CollectionPage', url: page, name: m.title, mainEntity: { '@type': 'ItemList', itemListElement: list.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.n, url: absoluteUrl(x.u) })) } })
  }
  const prod = products.find((x) => `/products/${x.id}` === m.path)
  if (prod) {
    graph.push({
      '@type': 'SoftwareApplication', name: prod.name, description: prod.description, url: prod.url, sameAs: page,
      applicationCategory: 'BusinessApplication', applicationSubCategory: 'Recruitment', operatingSystem: 'Web',
      featureList: prod.highlights, publisher: org, creator: org,
    })
  }
  if (m.path === '/training') {
    graph.push({
      '@type': 'ItemList', name: 'UKQAAI training programmes',
      itemListElement: programmes.filter((x) => x.id !== 'internships').map((x, i) => ({
        '@type': 'ListItem', position: i + 1,
        item: { '@type': 'Course', name: x.title, description: x.description, provider: org, url: `${page}#${x.id}`, teaches: x.topics, educationalLevel: x.audience, inLanguage: 'en',
          hasCourseInstance: [{ '@type': 'CourseInstance', courseMode: ['online', 'onsite'], instructor: founderRef }] },
      })),
    })
  }
  if (m.path === '/research') {
    graph.push({
      '@type': 'ItemList', name: 'Publications',
      itemListElement: publications.map((x, i) => ({
        '@type': 'ListItem', position: i + 1,
        item: { '@type': 'ScholarlyArticle', headline: x.title, name: x.title, datePublished: x.year, isPartOf: { '@type': 'Periodical', name: x.venue }, author: founderRef, keywords: x.topics.join(', '),
          ...(x.doi ? { sameAs: `https://doi.org/${x.doi}`, identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: x.doi } } : {}) },
      })),
    })
  }
  if (m.path === '/news') {
    graph.push({ '@type': 'Blog', '@id': `${page}#blog`, url: page, name: 'UKQAAI News & Insights', publisher: org, inLanguage: 'en',
      blogPost: posts.map((x) => ({ '@type': 'BlogPosting', headline: x.title, url: absoluteUrl(`/news/${x.slug}`), datePublished: x.dateLabel ?? x.date })) })
  }
  const post = posts.find((x) => `/news/${x.slug}` === m.path)
  if (post) {
    graph.push({
      '@type': 'BlogPosting', headline: post.title, description: post.excerpt, url: page, mainEntityOfPage: page,
      datePublished: post.dateLabel ?? post.date, ...(post.dateLabel ? {} : { dateModified: post.date }),
      articleSection: post.category, inLanguage: 'en',
      author: post.author.includes('UKQAAI') ? org : { ...founderLd, '@id': undefined, '@type': 'Person', url: `${site.url}/about/` },
      publisher: org, image: `${site.url}/images/logo-512.png`, isPartOf: { '@id': `${site.url}/news/#blog` },
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

export interface HeadTag {
  tag: 'meta' | 'link'
  attrs: Record<string, string>
}

export function headTags(m: PageMeta): HeadTag[] {
  const url = absoluteUrl(m.path)
  const title = pageTitle(m)
  const image = `${site.url}${site.ogImage}`
  const tags: HeadTag[] = [
    { tag: 'meta', attrs: { name: 'description', content: m.description } },
    { tag: 'meta', attrs: { name: 'robots', content: m.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large' } },
    { tag: 'meta', attrs: { property: 'og:type', content: m.path.startsWith('/news/') ? 'article' : 'website' } },
    { tag: 'meta', attrs: { property: 'og:site_name', content: site.name } },
    { tag: 'meta', attrs: { property: 'og:locale', content: site.locale } },
    { tag: 'meta', attrs: { property: 'og:title', content: title } },
    { tag: 'meta', attrs: { property: 'og:description', content: m.description } },
    { tag: 'meta', attrs: { property: 'og:image', content: image } },
    { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
    { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
    { tag: 'meta', attrs: { property: 'og:image:alt', content: `${site.name} — ${site.slogan}` } },
    { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    { tag: 'meta', attrs: { name: 'twitter:title', content: title } },
    { tag: 'meta', attrs: { name: 'twitter:description', content: m.description } },
    { tag: 'meta', attrs: { name: 'twitter:image', content: image } },
  ]
  const post = posts.find((x) => `/news/${x.slug}` === m.path)
  if (post) {
    if (!post.dateLabel) tags.push({ tag: 'meta', attrs: { property: 'article:published_time', content: post.date } })
    tags.push({ tag: 'meta', attrs: { property: 'article:section', content: post.category } })
  }
  if (site.verification.google) tags.push({ tag: 'meta', attrs: { name: 'google-site-verification', content: site.verification.google } })
  if (site.verification.bing) tags.push({ tag: 'meta', attrs: { name: 'msvalidate.01', content: site.verification.bing } })
  if (!m.noindex) {
    tags.push({ tag: 'meta', attrs: { property: 'og:url', content: url } })
    tags.push({ tag: 'link', attrs: { rel: 'canonical', href: url } })
  }
  return tags
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Serialised <head> fragment used by the prerender step. */
export function renderHead(m: PageMeta): string {
  const tags = headTags(m)
    .map((t) => `<${t.tag} ${Object.entries(t.attrs).map(([k, v]) => `${k}="${esc(v)}"`).join(' ')} data-seo>`)
    .join('\n    ')
  const json = JSON.stringify(structuredData(m)).replace(/</g, '\\u003c')
  return `<title>${esc(pageTitle(m))}</title>\n    ${tags}\n    <script type="application/ld+json" data-seo>${json}</script>`
}
