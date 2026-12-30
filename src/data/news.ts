/**
 * NEWS & INSIGHTS — CMS-ready content.
 *
 * To publish a post, add an object to `posts` (newest anywhere — the list is sorted by date).
 * Each post gets its own page at /news/<slug>, appears in the home page "Latest" section,
 * in the sitemap and in structured data automatically.
 *
 * The same shape can later be loaded from a headless CMS (Sanity, Contentful, Strapi, Supabase…)
 * by replacing `posts` with data fetched at build time.
 *
 * Only publish verified facts. Use `dateLabel` when the exact day is not known (e.g. '2026').
 */
export type PostCategory =
  | 'AI & Technology'
  | 'Research'
  | 'Publications'
  | 'Workshops & Training'
  | 'Product Updates'
  | 'Company News'

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'link'; text: string; href: string }

export interface Post {
  slug: string
  title: string
  category: PostCategory
  /** ISO date used for sorting and structured data. */
  date: string
  /** Shown instead of the formatted date when the exact day is not known. */
  dateLabel?: string
  author: string
  excerpt: string
  body: Block[]
}

export const postCategories: PostCategory[] = ['AI & Technology', 'Research', 'Publications', 'Workshops & Training', 'Product Updates', 'Company News']

const FOUNDER = 'Udayakumar Palanivelu'
const TEAM = 'UKQAAI Technologies'

const unsorted: Post[] = [
  {
    slug: 'new-ukqaai-website',
    title: 'A new UKQAAI website: technology, solutions, research and training in one place',
    category: 'Company News',
    date: '2026-12-30',
    author: TEAM,
    excerpt: 'Our redesigned website brings together our technology areas, products, industry solutions, research publications and training programmes.',
    body: [
      { type: 'p', text: 'We have redesigned the UKQAAI Technologies website around the three pillars of our work: AI and software engineering, research and scientific innovation, and education technology and digital platforms.' },
      { type: 'h2', text: 'What is new' },
      { type: 'ul', items: [
        'Technology pages for artificial intelligence, machine learning, generative AI, large language models, AI agents, software engineering, scientific computing, and IoT and emerging technologies.',
        'Solutions organised by industry, from education and healthcare research to manufacturing and startups.',
        'A research section with our founder’s peer-reviewed publications and DOI links.',
        'A training page where colleges and organisations can request a workshop or faculty development programme.',
        'This news section for research updates, product news and announcements.',
      ] },
      { type: 'p', text: 'The website is built for speed, accessibility and search visibility, and works in both light and dark themes.' },
    ],
  },
  {
    slug: 'workshops-and-fdps-now-available',
    title: 'Faculty development programmes and workshops: now accepting requests',
    category: 'Workshops & Training',
    date: '2026-12-30',
    author: TEAM,
    excerpt: 'Colleges, universities, schools and companies can now request FDPs, workshops and seminars on AI, machine learning, generative AI and research methodology.',
    body: [
      { type: 'p', text: 'UKQAAI Technologies offers hands-on programmes for faculty, IT professionals and students. Each programme is tailored to the audience, delivered online or on campus, and built around practical exercises.' },
      { type: 'h2', text: 'Programmes on offer' },
      { type: 'ul', items: [
        'Faculty development programmes (FDPs) on AI, machine learning and deep learning',
        'Generative AI workshops for teaching, research and administration',
        'Research methodology and publication programmes',
        'Technical seminars and guest lectures',
      ] },
      { type: 'p', text: 'To plan a programme, use the “Organise a workshop” form on our Training page and tell us about your audience, preferred dates and mode.' },
      { type: 'link', text: 'Organise a workshop', href: '/training#organise' },
    ],
  },
  {
    slug: 'udyam-msme-registration',
    title: 'UKQAAI Technologies is now a Udyam-registered MSME',
    category: 'Company News',
    date: '2026-12-02',
    author: TEAM,
    excerpt: 'UKQAAI Technologies is registered under Udyam with the Ministry of MSME, Government of India, as a micro enterprise providing services.',
    body: [
      { type: 'p', text: 'UKQAAI Technologies has been registered under Udyam with the Ministry of Micro, Small and Medium Enterprises (MSME), Government of India. Our Udyam Registration Number is UDYAM-TN-04-0144066.' },
      { type: 'p', text: 'The registration covers our activities in software development, web design, IT consultancy, software publishing, web portals, and education and training services. Anyone can verify the number on the official Udyam Registration portal.' },
      { type: 'link', text: 'See our registration details', href: '/about#registration' },
    ],
  },
  {
    slug: 'hr-services-for-faculty-and-institutions',
    title: 'HR services for faculty and educational institutions, in India and abroad',
    category: 'Company News',
    date: '2026-12-05',
    author: TEAM,
    excerpt: 'We now support colleges, universities and schools with faculty recruitment, HR policies, appraisal systems, onboarding and career services.',
    body: [
      { type: 'p', text: 'Building on our experience in higher education and our faculty-hiring platform AcadexMatch, we now offer HR services for educational institutions — including institutions outside India that want to reach qualified faculty from India.' },
      { type: 'ul', items: ['Faculty recruitment, screening and interview support', 'HR policies, service rules and appraisal systems', 'Onboarding and induction programmes', 'Career services for faculty'] },
      { type: 'link', text: 'Explore HR services', href: '/services/hr-services' },
    ],
  },
  {
    slug: 'ninety-day-internship-syllabus',
    title: 'Published: a 90-day internship schedule and syllabus with free video lessons',
    category: 'Workshops & Training',
    date: '2026-12-04',
    author: TEAM,
    excerpt: 'Our engineering internship now has a week-by-week plan across five tracks, with hands-on tasks, deliverables and free YouTube lessons for every week.',
    body: [
      { type: 'p', text: 'Pre-final and final year engineering students who join our internship follow a structured 13-week plan: two weeks of foundations, six weeks in a chosen track, a four-week guided project and a final review.' },
      { type: 'p', text: 'Tracks cover AI and machine learning, full-stack web development, research and scientific computing, data analytics, and IoT and embedded applications.' },
      { type: 'link', text: 'View the 90-day schedule', href: '/careers/engineering-internship/schedule' },
    ],
  },
  {
    slug: 'engineering-internship-launch',
    title: 'Internship programme launched for engineering students',
    category: 'Company News',
    date: '2026-11-05',
    author: TEAM,
    excerpt: 'A remote, project-based internship of 2–3 months for pre-final and final year engineering students across India.',
    body: [
      { type: 'p', text: 'UKQAAI Technologies has opened a remote internship for pre-final and final year engineering students. Interns work on real AI, software, research and EdTech projects with regular mentoring and feedback.' },
      { type: 'link', text: 'See internship details and apply', href: '/careers/engineering-internship' },
    ],
  },
  {
    slug: 'cst-gcnn-ieee-access',
    title: 'Published in IEEE Access: CST-GCNN for schizophrenia classification',
    category: 'Publications',
    date: '2026-01-01',
    dateLabel: '2026',
    author: TEAM,
    excerpt: 'A spatio-temporal connectome graph network for schizophrenia classification, from our founder’s doctoral research, is published in IEEE Access.',
    body: [
      { type: 'p', text: 'CST-GCNN, a spatio-temporal connectome graph network for schizophrenia classification, has been published in IEEE Access. The work comes from our founder’s doctoral research on graph neural networks for brain connectome analysis.' },
      { type: 'link', text: 'Read the paper (DOI 10.1109/ACCESS.2026.3586749)', href: 'https://doi.org/10.1109/ACCESS.2026.3586749' },
    ],
  },
  {
    slug: 'cgat-results-in-engineering',
    title: 'Published in Results in Engineering: CGAT for Alzheimer’s disease classification',
    category: 'Publications',
    date: '2025-01-01',
    dateLabel: '2025',
    author: TEAM,
    excerpt: 'The Connectome Graph Attention Network (CGAT), a multimodal approach to Alzheimer’s disease classification, is published in Results in Engineering.',
    body: [
      { type: 'p', text: 'The Connectome Graph Attention Network (CGAT) combines brain connectivity information from multiple imaging modalities to classify Alzheimer’s disease and control groups. It is published in Results in Engineering (Elsevier).' },
      { type: 'link', text: 'Read the paper (DOI 10.1016/j.rineng.2025.105200)', href: 'https://doi.org/10.1016/j.rineng.2025.105200' },
    ],
  },
  {
    slug: 'theschoolteacher-in-development',
    title: 'Product update: TheSchoolTeacher is in development',
    category: 'Product Updates',
    date: '2026-12-30',
    author: TEAM,
    excerpt: 'Our second platform, TheSchoolTeacher, will connect school teachers with schools that are hiring. It is currently in development.',
    body: [
      { type: 'p', text: 'After AcadexMatch for higher education, we are building TheSchoolTeacher — a recruitment and career platform for school teachers and the schools that hire them.' },
      { type: 'ul', items: ['Teacher recruitment for schools', 'School job opportunities in one place', 'Teacher profiles that highlight subjects, grades and experience', 'Career services for teachers'] },
      { type: 'p', text: 'The platform is in development. We will share launch news here.' },
      { type: 'link', text: 'About our products', href: '/products' },
    ],
  },
  {
    slug: 'why-graph-neural-networks-for-brain-connectomes',
    title: 'Why graph neural networks suit brain connectome analysis',
    category: 'Research',
    date: '2026-12-30',
    author: FOUNDER,
    excerpt: 'The brain is a network. Graph neural networks learn directly from that structure — here is why that matters for neuroimaging research.',
    body: [
      { type: 'p', text: 'A brain connectome describes how regions of the brain are connected. Diffusion MRI gives structural connections — physical white-matter pathways — while functional MRI gives functional connections: regions whose activity rises and falls together. Either way, the result is a network: brain regions are nodes and connections are edges.' },
      { type: 'h2', text: 'The limits of flattening a network' },
      { type: 'p', text: 'Traditional machine learning often flattens a connectivity matrix into a long list of numbers. That discards the structure that makes the data meaningful: which regions are neighbours, which form communities and how information can flow between them.' },
      { type: 'h2', text: 'What graph neural networks do differently' },
      { type: 'p', text: 'Graph neural networks (GNNs) learn by passing messages along edges. Each region updates its representation using information from the regions it is connected to. After a few layers, every node carries information about its wider neighbourhood, and the whole graph can be summarised for a prediction such as patient or control.' },
      { type: 'ul', items: [
        'Structure is preserved, so models can learn patterns that depend on connectivity.',
        'Attention mechanisms can highlight which connections matter most, which helps interpretation.',
        'Structural and functional connectivity can be combined in multimodal models.',
        'Spatio-temporal variants can follow how functional connectivity changes over time.',
      ] },
      { type: 'h2', text: 'Rigour matters' },
      { type: 'p', text: 'Neuroimaging datasets are small and vary between scanners and sites. Reliable results need careful preprocessing, subject-level data splits with no leakage, repeated cross-validation, statistical testing against strong baselines and honest reporting of limitations. These principles guide both our research and the research software we build for others.' },
      { type: 'link', text: 'See our publications', href: '/research#publications' },
    ],
  },
  {
    slug: 'generative-ai-in-teaching-checklist',
    title: 'Using generative AI responsibly in teaching: a practical checklist for faculty',
    category: 'AI & Technology',
    date: '2026-12-30',
    author: FOUNDER,
    excerpt: 'Generative AI can save faculty time. A short checklist helps make sure it improves learning rather than replacing it.',
    body: [
      { type: 'p', text: 'Generative AI tools can draft questions, explain concepts in different ways and give quick feedback. Used well, they free up time for the parts of teaching that need a human. Used carelessly, they can spread errors and weaken learning. This checklist is a practical starting point.' },
      { type: 'h2', text: 'Before you use it' },
      { type: 'ul', items: [
        'Decide the purpose: drafting, explaining, practice questions or feedback.',
        'Check your institution’s policy on AI use for staff and students.',
        'Never paste students’ personal data or unpublished research into public tools.',
      ] },
      { type: 'h2', text: 'While you use it' },
      { type: 'ul', items: [
        'Give context: course level, learning outcomes and the format you need.',
        'Treat every output as a draft and check facts, formulas and references.',
        'Ask for several versions and choose or combine the best.',
      ] },
      { type: 'h2', text: 'With students' },
      { type: 'ul', items: [
        'State clearly when AI use is allowed and how it should be acknowledged.',
        'Design assessments that value reasoning, process and oral explanation.',
        'Teach students to question AI answers, not just copy them.',
      ] },
      { type: 'p', text: 'We run hands-on faculty development programmes on these practices, with exercises in each participant’s own subject.' },
      { type: 'link', text: 'Organise a workshop', href: '/training#organise' },
    ],
  },
]

export const posts: Post[] = [...unsorted].sort((a, b) => b.date.localeCompare(a.date))
export const getPost = (slug: string) => posts.find((p) => p.slug === slug)
export const formatPostDate = (p: Post) =>
  p.dateLabel ?? new Date(`${p.date}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
