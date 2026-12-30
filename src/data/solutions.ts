import type { IconName } from '@/components/Icon'

/**
 * SOLUTIONS BY INDUSTRY — shown in the Solutions menu, on the home page and at /solutions/<slug>.
 * Each industry lists real challenges and how UKQAAI addresses them.
 */
export interface Solution {
  slug: string
  title: string
  short: string
  icon: IconName
  summary: string
  challenges: string[]
  approach: { title: string; description: string }[]
  technologies: string[]
  services: string[]
  products?: string[]
  seoTitle: string
  seoDescription: string
}

export const solutions: Solution[] = [
  {
    slug: 'education-academia',
    title: 'Education and Academia',
    short: 'Education & Academia',
    icon: 'graduation',
    summary: 'Recruitment platforms, learning technology, analytics and AI training for colleges, universities and schools.',
    challenges: [
      'Finding and hiring qualified faculty and teachers quickly',
      'Manual, time-consuming administration, assessment and reporting',
      'Faculty and students who need practical skills in AI and new technologies',
      'Compiling data for accreditation and quality reviews',
    ],
    approach: [
      { title: 'Recruitment platforms', description: 'AcadexMatch and TheSchoolTeacher connect institutions with qualified educators.' },
      { title: 'EdTech development', description: 'Learning platforms, assessment tools and institutional portals.' },
      { title: 'Analytics', description: 'Dashboards for student performance, placement and accreditation data.' },
      { title: 'Training & FDPs', description: 'Hands-on programmes in AI, machine learning and research methods.' },
    ],
    technologies: ['generative-ai', 'software-engineering', 'machine-learning'],
    services: ['edtech', 'training', 'hr-services'],
    products: ['acadexmatch', 'theschoolteacher'],
    seoTitle: 'Technology Solutions for Education and Academia',
    seoDescription: 'Recruitment platforms, EdTech, analytics and AI training for colleges, universities and schools from UKQAAI Technologies.',
  },
  {
    slug: 'healthcare-medical-research',
    title: 'Healthcare and Medical Research',
    short: 'Healthcare & Medical Research',
    icon: 'heart',
    summary: 'Medical imaging AI and research data tools for hospitals, clinicians and medical research teams.',
    challenges: [
      'Large volumes of imaging data that are slow to analyse by hand',
      'Research results that are difficult to reproduce',
      'Strict requirements for privacy and patient data protection',
      'Limited in-house expertise in deep learning',
    ],
    approach: [
      { title: 'Medical imaging AI', description: 'Classification and segmentation models for MRI, fMRI and DTI studies.' },
      { title: 'Brain connectomics', description: 'Graph neural networks for neurological and psychiatric research.' },
      { title: 'Reproducible pipelines', description: 'Versioned preprocessing and experiments that others can repeat.' },
      { title: 'Privacy by design', description: 'De-identified data handling and documented model limitations.' },
    ],
    technologies: ['scientific-computing', 'artificial-intelligence', 'machine-learning'],
    services: ['research-computing', 'artificial-intelligence'],
    seoTitle: 'AI for Healthcare and Medical Research',
    seoDescription: 'Medical imaging AI, brain connectome analysis and reproducible research pipelines for healthcare and medical research teams.',
  },
  {
    slug: 'information-technology',
    title: 'Information Technology',
    short: 'Information Technology',
    icon: 'code',
    summary: 'AI features, APIs and engineering support for software companies and IT teams.',
    challenges: [
      'Adding AI features without a dedicated machine learning team',
      'Integrating language models safely with existing systems',
      'Keeping up with fast-changing AI tools and practices',
      'Upskilling developers in AI and modern engineering',
    ],
    approach: [
      { title: 'AI integration', description: 'LLM, search and prediction features added to your products.' },
      { title: 'APIs and services', description: 'Reliable, documented services that fit your architecture.' },
      { title: 'AI agents', description: 'Automation of multi-step internal workflows with human approval.' },
      { title: 'Developer training', description: 'Workshops on generative AI, LLMs and machine learning.' },
    ],
    technologies: ['large-language-models', 'ai-agents', 'software-engineering'],
    services: ['software-development', 'artificial-intelligence', 'training'],
    seoTitle: 'AI and Software Solutions for IT Companies',
    seoDescription: 'AI integration, LLM features, APIs, AI agents and developer training for software companies and IT teams.',
  },
  {
    slug: 'manufacturing',
    title: 'Manufacturing',
    short: 'Manufacturing',
    icon: 'factory',
    summary: 'Visual inspection, monitoring and predictive analytics for factories and industrial operations.',
    challenges: [
      'Manual quality inspection that is slow and inconsistent',
      'Unplanned downtime from equipment failures',
      'Sensor data that is collected but rarely analysed',
      'Limited visibility of operations in real time',
    ],
    approach: [
      { title: 'Visual inspection', description: 'Computer vision prototypes to detect defects on images.' },
      { title: 'Predictive analytics', description: 'Models that learn early warning signs from sensor history.' },
      { title: 'IoT monitoring', description: 'Sensor dashboards and alerts (in development).' },
      { title: 'Proof of concept first', description: 'Small, measurable pilots before larger investment.' },
    ],
    technologies: ['artificial-intelligence', 'machine-learning', 'iot-emerging-technologies'],
    services: ['artificial-intelligence', 'iot'],
    seoTitle: 'AI and IoT Solutions for Manufacturing',
    seoDescription: 'Computer vision inspection, predictive analytics and IoT monitoring pilots for manufacturing and industrial operations.',
  },
  {
    slug: 'research-scientific-computing',
    title: 'Research and Scientific Computing',
    short: 'Research & Scientific Computing',
    icon: 'microscope',
    summary: 'Research software, deep learning and graph learning support for labs, institutes and doctoral researchers.',
    challenges: [
      'Research code that is hard to maintain, share or reproduce',
      'Choosing and benchmarking the right models for a study',
      'Limited time to turn experiments into publications',
      'Training students in rigorous research methods',
    ],
    approach: [
      { title: 'Research software', description: 'Clean, tested, documented code and data pipelines.' },
      { title: 'Model benchmarking', description: 'Fair comparisons with statistical testing on public datasets.' },
      { title: 'Graph & physics-informed ML', description: 'GNNs and PINNs for scientific problems.' },
      { title: 'Research methodology', description: 'Training in study design, writing and publishing.' },
    ],
    technologies: ['scientific-computing', 'machine-learning', 'artificial-intelligence'],
    services: ['research-computing', 'training'],
    seoTitle: 'Research Software and Scientific Computing Solutions',
    seoDescription: 'Research software, model benchmarking, graph neural networks and research methodology training for labs and institutes.',
  },
  {
    slug: 'startups-enterprises',
    title: 'Startups and Enterprises',
    short: 'Startups & Enterprises',
    icon: 'rocket',
    summary: 'From a first SaaS product to AI automation inside established organisations.',
    challenges: [
      'Turning an idea into a working product quickly and affordably',
      'Repetitive internal processes that consume staff time',
      'Uncertainty about where AI can genuinely help',
      'Scaling products securely as users grow',
    ],
    approach: [
      { title: 'MVP development', description: 'A focused first version, built to be extended.' },
      { title: 'Process automation', description: 'Workflows and AI agents for repetitive tasks.' },
      { title: 'AI readiness', description: 'Honest assessment of where AI adds value — and where it does not.' },
      { title: 'Cloud engineering', description: 'Secure, scalable deployment and monitoring.' },
    ],
    technologies: ['software-engineering', 'ai-agents', 'generative-ai'],
    services: ['software-development', 'artificial-intelligence'],
    seoTitle: 'Software and AI Solutions for Startups and Enterprises',
    seoDescription: 'MVP development, process automation, AI readiness and cloud engineering for startups and established enterprises.',
  },
]

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug)
