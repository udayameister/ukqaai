import { technologies } from './technologies'
import { solutions } from './solutions'
import { products } from './products'
import { services } from './services'

/** Header and footer navigation — edit labels and order here. */
export type MenuKey = 'technology' | 'products' | 'solutions'

export const mainNav: { label: string; to: string; menu?: MenuKey }[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Technology', to: '/technology', menu: 'technology' },
  { label: 'Products', to: '/products', menu: 'products' },
  { label: 'Solutions', to: '/solutions', menu: 'solutions' },
  { label: 'Research', to: '/research' },
  { label: 'Training', to: '/training' },
  { label: 'Contact', to: '/contact' },
]

export const footerColumns: { title: string; links: { label: string; to: string; external?: boolean }[] }[] = [
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Careers', to: '/careers' },
      { label: 'News & insights', to: '/news' },
    ],
  },
  {
    title: 'Technology',
    links: [
      { label: 'Artificial Intelligence', to: '/technology/artificial-intelligence' },
      { label: 'Machine Learning', to: '/technology/machine-learning' },
      { label: 'Large Language Models', to: '/technology/large-language-models' },
      { label: 'AI Agents', to: '/technology/ai-agents' },
    ],
  },
  {
    title: 'Products',
    links: [
      ...products.map((p) => ({ label: p.name, to: `/products/${p.id}` })),
      { label: 'All products', to: '/products' },
    ],
  },
  {
    title: 'Research',
    links: [
      { label: 'Publications', to: '/research#publications' },
      { label: 'Projects', to: '/research#topics' },
      { label: 'Collaboration', to: '/research#collaborate' },
    ],
  },
  {
    title: 'Education',
    links: [
      { label: 'Training', to: '/training' },
      { label: 'FDP', to: '/training#fdp' },
      { label: 'Workshops', to: '/training#organise' },
      { label: 'Internships', to: '/careers/engineering-internship' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms and Conditions', to: '/terms' },
      { label: 'Cookie Policy', to: '/cookie-policy' },
      { label: 'Accessibility', to: '/accessibility' },
    ],
  },
]

export const menuData = { technologies, solutions, products, services }
