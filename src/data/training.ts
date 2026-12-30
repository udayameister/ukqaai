import type { IconName } from '@/components/Icon'

/** TRAINING & EDUCATION — shown on /training and the home page. */
export interface Programme {
  id: string
  title: string
  icon: IconName
  audience: string
  description: string
  topics: string[]
  format: string
  link?: { label: string; to: string }
}

export const programmes: Programme[] = [
  {
    id: 'fdp',
    title: 'Faculty Development Programmes',
    icon: 'graduation',
    audience: 'College and university faculty',
    description: 'Multi-day FDPs that build practical skills in AI and modern teaching with technology, with hands-on labs in each session.',
    topics: ['AI and machine learning fundamentals', 'Deep learning with Python', 'AI tools for teaching and assessment', 'Outcome-based teaching with technology'],
    format: '3–5 days · online or on campus',
  },
  {
    id: 'genai',
    title: 'Generative AI Workshops',
    icon: 'sparkles',
    audience: 'Faculty, IT teams and students',
    description: 'Practical, responsible use of generative AI and large language models for teaching, research, administration and software work.',
    topics: ['Prompt engineering', 'Retrieval-augmented generation (RAG)', 'Building simple AI assistants', 'Responsible and ethical use'],
    format: '1–2 days · online or on site',
  },
  {
    id: 'ml',
    title: 'Machine Learning Training',
    icon: 'gauge',
    audience: 'Students, developers and analysts',
    description: 'From data handling to model evaluation, with real datasets and a mini-project.',
    topics: ['NumPy, Pandas and visualisation', 'Supervised and unsupervised learning', 'Model evaluation and validation', 'Deploying a model'],
    format: '2–5 days or a semester course',
  },
  {
    id: 'dl',
    title: 'Deep Learning Workshops',
    icon: 'brain',
    audience: 'Faculty, researchers and senior students',
    description: 'Neural networks in PyTorch, CNNs for images and an introduction to graph neural networks.',
    topics: ['Neural network foundations', 'CNNs and transfer learning', 'Medical imaging case studies', 'Graph neural networks'],
    format: '2–3 days · hands-on with GPUs on Google Colab',
  },
  {
    id: 'internships',
    title: 'Student Internships',
    icon: 'briefcase',
    audience: 'Pre-final and final year engineering students',
    description: 'A remote, 2–3 month internship with a 90-day syllabus, five tracks, a guided project and weekly mentoring.',
    topics: ['AI & ML', 'Full-stack web development', 'Research & scientific computing', 'Data analytics, IoT & embedded'],
    format: '2–3 months · online · ₹1,000/month stipend',
    link: { label: 'Internship details', to: '/careers/engineering-internship' },
  },
  {
    id: 'research-methods',
    title: 'Research Methodology Programmes',
    icon: 'microscope',
    audience: 'PhD scholars, faculty and PG students',
    description: 'Planning, conducting and publishing research with rigour — including the responsible use of AI tools.',
    topics: ['Literature review and research gaps', 'Experimental design and statistics', 'Reproducible code and data', 'Writing and publishing in indexed journals'],
    format: '2–5 days · online or on campus',
  },
  {
    id: 'seminars',
    title: 'Technical Seminars',
    icon: 'presentation',
    audience: 'Departments, clubs and conferences',
    description: 'Guest lectures and seminars on recent advances in AI, generative AI and scientific machine learning.',
    topics: ['Generative AI and LLMs today', 'AI in healthcare and neuroimaging', 'Careers in AI and research', 'Emerging technologies'],
    format: '1–3 hours · online or on campus',
  },
]

export const trainingSteps: { title: string; description: string }[] = [
  { title: 'Tell us your needs', description: 'Audience, level, goals, dates and online or on-site delivery.' },
  { title: 'Agree the plan', description: 'A session-wise syllabus with hands-on labs and outcomes for your approval.' },
  { title: 'Hands-on delivery', description: 'Live sessions with demonstrations, guided labs and real datasets.' },
  { title: 'Assess & certify', description: 'Assignments or quizzes, feedback and participation certificates.' },
]
