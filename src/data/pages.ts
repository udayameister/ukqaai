import { services } from './services'
import { openJobs } from './careers'
import { technologies } from './technologies'
import { solutions } from './solutions'
import { products } from './products'
import { posts } from './news'

/**
 * SEO METADATA FOR EVERY PAGE.
 * `path` has no trailing slash (except home). Titles get " | UKQAAI Technologies" appended
 * automatically unless `fullTitle` is set. Keep descriptions 120–160 characters.
 */
export interface PageMeta {
  path: string
  title: string
  description: string
  fullTitle?: boolean
  /** Breadcrumb trail (excluding Home), used for BreadcrumbList schema. */
  crumbs?: { name: string; path: string }[]
  noindex?: boolean
  changefreq?: 'weekly' | 'monthly' | 'yearly'
  priority?: number
}

const servicePages: PageMeta[] = services.map((s) => ({
  path: `/services/${s.slug}`,
  title: s.seoTitle,
  description: s.seoDescription,
  crumbs: [
    { name: 'Services', path: '/services' },
    { name: s.shortTitle, path: `/services/${s.slug}` },
  ],
  priority: 0.8,
}))

export const pages: PageMeta[] = [
  {
    path: '/',
    title: 'UKQAAI Technologies | Engineering Intelligence. Empowering Innovation.',
    fullTitle: true,
    description:
      'UKQAAI Technologies: research-driven AI, machine learning, generative AI, software engineering, scientific computing and education technology.',
    changefreq: 'weekly',
    priority: 1,
  },
  {
    path: '/about',
    title: 'About Us',
    description:
      'Learn about UKQAAI Technologies — our vision, mission, research-driven approach, founder and commitment to responsible, ethical AI.',
    crumbs: [{ name: 'About', path: '/about' }],
    priority: 0.8,
  },
  {
    path: '/services',
    title: 'IT, AI, EdTech, Training & HR Services',
    description:
      'Explore UKQAAI services: AI and ML, EdTech, research computing, software, training and FDPs, HR for faculty and institutions, IoT and quantum research.',
    crumbs: [{ name: 'Services', path: '/services' }],
    priority: 0.9,
  },
  ...servicePages,
  {
    path: '/products',
    title: 'Products: AcadexMatch & TheSchoolTeacher',
    description:
      'UKQAAI platforms: AcadexMatch for AI-powered academic recruitment, and TheSchoolTeacher for school teacher recruitment and careers.',
    crumbs: [{ name: 'Products', path: '/products' }],
    priority: 0.9,
  },
  {
    path: '/research',
    title: 'Research & Innovation',
    description:
      'Research at UKQAAI: brain connectome mapping, graph neural networks, schizophrenia and Alzheimer’s classification, medical imaging, PINNs and MRS.',
    crumbs: [{ name: 'Research', path: '/research' }],
    priority: 0.7,
  },
  {
    path: '/technology',
    title: 'Technology: AI, ML, Generative AI, LLMs & More',
    description:
      'UKQAAI technology areas: AI, machine learning, generative AI, LLMs, AI agents, software engineering, scientific computing, IoT and emerging technologies.',
    crumbs: [{ name: 'Technology', path: '/technology' }],
    priority: 0.9,
  },
  ...technologies.map((t) => ({
    path: `/technology/${t.slug}`,
    title: t.seoTitle,
    description: t.seoDescription,
    crumbs: [{ name: 'Technology', path: '/technology' }, { name: t.title, path: `/technology/${t.slug}` }],
    priority: 0.8,
  })),
  ...products.map((p) => ({
    path: `/products/${p.id}`,
    title: `${p.name}: ${p.tagline}`.length > 51 ? p.name : `${p.name}: ${p.tagline}`,
    description: (p.id === 'acadexmatch'
      ? 'AcadexMatch by UKQAAI: AI-powered academic recruitment — faculty job discovery, AI candidate matching, resume optimisation and research opportunities.'
      : 'TheSchoolTeacher by UKQAAI: a school teacher recruitment and career platform with teacher profiles, school jobs and career services. In development.'),
    crumbs: [{ name: 'Products', path: '/products' }, { name: p.name, path: `/products/${p.id}` }],
    priority: 0.8,
  })),
  {
    path: '/solutions',
    title: 'Solutions by Industry and Service',
    description:
      'AI, software and EdTech solutions for education, healthcare research, IT, manufacturing, research organisations, startups and enterprises.',
    crumbs: [{ name: 'Solutions', path: '/solutions' }],
    priority: 0.9,
  },
  ...solutions.map((s) => ({
    path: `/solutions/${s.slug}`,
    title: s.seoTitle,
    description: s.seoDescription,
    crumbs: [{ name: 'Solutions', path: '/solutions' }, { name: s.short, path: `/solutions/${s.slug}` }],
    priority: 0.7,
  })),
  {
    path: '/training',
    title: 'Training, FDPs & Workshops in AI',
    description:
      'Faculty development programmes, generative AI and deep learning workshops, ML training, research methodology, seminars and student internships.',
    crumbs: [{ name: 'Training', path: '/training' }],
    priority: 0.9,
  },
  {
    path: '/news',
    title: 'News & Insights',
    description:
      'UKQAAI news: research updates, publication announcements, product updates, workshop announcements, company news and articles on AI and technology.',
    crumbs: [{ name: 'News & insights', path: '/news' }],
    changefreq: 'weekly',
    priority: 0.7,
  },
  ...posts.map((p) => ({
    path: `/news/${p.slug}`,
    title: p.title.length > 51 ? p.title.slice(0, p.title.lastIndexOf(' ', 50)).replace(/[:,—–-]\s*$/, '') : p.title,
    description: p.excerpt.length > 160 ? `${p.excerpt.slice(0, 157)}…` : p.excerpt,
    crumbs: [{ name: 'News & insights', path: '/news' }, { name: p.title, path: `/news/${p.slug}` }],
    priority: 0.6,
  })),
  {
    path: '/careers',
    title: 'Careers, Internships & Research Collaboration',
    description:
      'Join UKQAAI Technologies. Learn about careers, internships and research collaboration opportunities, and send us your CV.',
    crumbs: [{ name: 'Careers', path: '/careers' }],
    priority: 0.6,
  },
  ...openJobs.map((j) => ({
    path: `/careers/${j.slug}`,
    title: j.seoTitle ?? `${j.title} — Apply Online`,
    description: j.seoDescription,
    crumbs: [{ name: 'Careers', path: '/careers' }, { name: 'Internship', path: `/careers/${j.slug}` }],
    changefreq: 'weekly' as const,
    priority: 0.7,
  })),
  ...openJobs
    .filter((j) => j.slug === 'engineering-internship')
    .map((j) => ({
      path: `/careers/${j.slug}/schedule`,
      title: '90-Day Internship Schedule & Syllabus',
      description:
        'Week-by-week 90-day internship plan: foundations, syllabus for AI & ML, web, research, data analytics and IoT tracks, a guided project and free YouTube lessons.',
      crumbs: [
        { name: 'Careers', path: '/careers' },
        { name: 'Internship', path: `/careers/${j.slug}` },
        { name: '90-day schedule', path: `/careers/${j.slug}/schedule` },
      ],
      changefreq: 'monthly' as const,
      priority: 0.6,
    })),
  {
    path: '/contact',
    title: 'Contact Us',
    description:
      'Contact UKQAAI Technologies to discuss an AI, software, EdTech or research project. We would be glad to hear about your goals.',
    crumbs: [{ name: 'Contact', path: '/contact' }],
    priority: 0.8,
  },
  { path: '/privacy-policy', title: 'Privacy Policy', description: 'How UKQAAI Technologies collects, uses and protects personal information submitted through this website.', crumbs: [{ name: 'Privacy policy', path: '/privacy-policy' }], changefreq: 'yearly', priority: 0.3 },
  { path: '/terms', title: 'Terms and Conditions', description: 'Terms and conditions governing the use of the UKQAAI Technologies website.', crumbs: [{ name: 'Terms and conditions', path: '/terms' }], changefreq: 'yearly', priority: 0.3 },
  { path: '/cookie-policy', title: 'Cookie Policy', description: 'How the UKQAAI Technologies website uses cookies and local storage, and how you can control them.', crumbs: [{ name: 'Cookie policy', path: '/cookie-policy' }], changefreq: 'yearly', priority: 0.3 },
  { path: '/disclaimer', title: 'Disclaimer', description: 'Disclaimer for information published on the UKQAAI Technologies website.', crumbs: [{ name: 'Disclaimer', path: '/disclaimer' }], changefreq: 'yearly', priority: 0.3 },
  { path: '/accessibility', title: 'Accessibility Statement', description: 'Our commitment to making the UKQAAI Technologies website accessible, targeting WCAG 2.2 AA.', crumbs: [{ name: 'Accessibility', path: '/accessibility' }], changefreq: 'yearly', priority: 0.3 },
]

export const adminMeta: PageMeta = {
  path: '/admin',
  title: 'Admin',
  description: 'UKQAAI Technologies admin panel.',
  noindex: true,
}

export const notFoundMeta: PageMeta = {
  path: '/404',
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found.',
  noindex: true,
}

const normalise = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p)
export const getPageMeta = (pathname: string): PageMeta =>
  pages.find((p) => p.path === normalise(pathname)) ?? (normalise(pathname) === '/admin' ? adminMeta : notFoundMeta)
