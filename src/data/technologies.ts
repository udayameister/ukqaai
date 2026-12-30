import type { IconName } from '@/components/Icon'

/**
 * TECHNOLOGY AREAS — shown in the Technology mega menu, the home page overview
 * and at /technology/<slug>. `visual` picks the illustration drawn by <TechVisual />.
 * `services` links to the service pages that deliver this technology.
 */
export type TechVisualKind = 'ai' | 'ml' | 'genai' | 'llm' | 'agents' | 'software' | 'scientific' | 'iot'

export interface Technology {
  slug: string
  title: string
  short: string
  icon: IconName
  visual: TechVisualKind
  summary: string
  description: string
  capabilities: { title: string; description: string }[]
  useCases: string[]
  tools: string[]
  services: string[]
  seoTitle: string
  seoDescription: string
}

export const technologies: Technology[] = [
  {
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    short: 'AI',
    icon: 'brain',
    visual: 'ai',
    summary: 'Intelligent systems that see, read, predict and decide — designed around real problems and measured honestly.',
    description:
      'We design and build AI systems that solve specific, measurable problems: computer vision for images and medical scans, natural language processing for documents, and decision support that helps people act with confidence. Every system is evaluated on real data, with its limits documented.',
    capabilities: [
      { title: 'Computer vision', description: 'Image classification, detection and segmentation, including medical imaging.' },
      { title: 'Natural language processing', description: 'Document understanding, classification, search and summarisation.' },
      { title: 'Decision support', description: 'Models that rank, recommend and flag, with explanations people can check.' },
      { title: 'Responsible AI', description: 'Bias checks, privacy by design, human oversight and clear documentation.' },
    ],
    useCases: ['Automated document and form processing', 'Visual inspection and image analysis', 'Recommendation and matching systems', 'Analytics dashboards with AI insights'],
    tools: ['Python', 'PyTorch', 'TensorFlow', 'OpenCV', 'scikit-learn', 'FastAPI'],
    services: ['artificial-intelligence', 'research-computing'],
    seoTitle: 'Artificial Intelligence Development',
    seoDescription: 'AI development by UKQAAI Technologies: computer vision, NLP, decision support and responsible AI built and evaluated on real data.',
  },
  {
    slug: 'machine-learning',
    title: 'Machine Learning',
    short: 'ML',
    icon: 'gauge',
    visual: 'ml',
    summary: 'Predictive models built on sound data practice: clean pipelines, fair evaluation and reproducible results.',
    description:
      'Machine learning is only as good as its data and evaluation. We build end-to-end pipelines — from data cleaning and feature engineering to model selection, validation and deployment — so predictions are reliable, reproducible and easy to maintain.',
    capabilities: [
      { title: 'Predictive modelling', description: 'Classification, regression and forecasting for structured data.' },
      { title: 'Feature engineering', description: 'Turning raw records into signals models can learn from.' },
      { title: 'Model evaluation', description: 'Cross-validation, statistical testing and error analysis before launch.' },
      { title: 'MLOps', description: 'Versioned data and models, monitoring and retraining in production.' },
    ],
    useCases: ['Student performance and retention analytics', 'Demand and resource forecasting', 'Risk scoring and anomaly detection', 'Quality prediction from sensor data'],
    tools: ['scikit-learn', 'XGBoost', 'Pandas', 'MLflow', 'Docker', 'PostgreSQL'],
    services: ['artificial-intelligence', 'research-computing'],
    seoTitle: 'Machine Learning Solutions',
    seoDescription: 'Machine learning solutions: predictive models, feature engineering, rigorous evaluation and MLOps for reliable, reproducible results.',
  },
  {
    slug: 'generative-ai',
    title: 'Generative AI',
    short: 'Generative AI',
    icon: 'sparkles',
    visual: 'genai',
    summary: 'Content, code and knowledge assistants that save time — grounded in your own data and reviewed by people.',
    description:
      'Generative AI can draft, summarise, translate and explain at scale. We build applications that are grounded in your own documents, controlled by clear prompts and guardrails, and designed so that people stay in charge of the final output.',
    capabilities: [
      { title: 'Content generation', description: 'Drafting reports, questions, summaries and learning material.' },
      { title: 'Retrieval-augmented generation', description: 'Answers grounded in your documents, with sources shown.' },
      { title: 'Guardrails and evaluation', description: 'Testing for accuracy, hallucinations and unsafe output.' },
      { title: 'Training for teams', description: 'Practical workshops on using generative AI responsibly.' },
    ],
    useCases: ['Question paper and course material drafting', 'Policy and regulation Q&A assistants', 'Report and minutes summarisation', 'Personalised learning feedback'],
    tools: ['LangChain', 'Hugging Face', 'Vector databases', 'OpenAI / open models', 'Streamlit'],
    services: ['artificial-intelligence', 'edtech', 'training'],
    seoTitle: 'Generative AI Solutions and Training',
    seoDescription: 'Generative AI applications grounded in your data — RAG assistants, content generation, guardrails — plus responsible-use training for teams.',
  },
  {
    slug: 'large-language-models',
    title: 'Large Language Models',
    short: 'LLMs',
    icon: 'chat',
    visual: 'llm',
    summary: 'Choosing, adapting and deploying language models so they are accurate, affordable and private.',
    description:
      'We help organisations get dependable results from large language models: selecting the right model, writing and testing prompts, connecting models to private knowledge, fine-tuning where it is justified, and deploying with cost, latency and data protection in mind.',
    capabilities: [
      { title: 'Model selection', description: 'Comparing hosted and open models on your tasks, cost and privacy needs.' },
      { title: 'Prompt engineering', description: 'Structured, tested prompts with measurable quality.' },
      { title: 'Fine-tuning', description: 'Adapting open models to your domain when prompting is not enough.' },
      { title: 'Private deployment', description: 'On-premise or private-cloud options for sensitive data.' },
    ],
    useCases: ['Academic and HR document assistants', 'Semantic search across archives', 'Structured data extraction from text', 'Multilingual content support'],
    tools: ['Transformers', 'PEFT / LoRA', 'vLLM', 'Embeddings', 'Evaluation suites'],
    services: ['artificial-intelligence', 'software-development'],
    seoTitle: 'Large Language Model (LLM) Development',
    seoDescription: 'LLM services: model selection, prompt engineering, fine-tuning and private deployment for accurate, affordable and secure language AI.',
  },
  {
    slug: 'ai-agents',
    title: 'AI Agents',
    short: 'AI Agents',
    icon: 'bot',
    visual: 'agents',
    summary: 'Assistants that plan, use tools and complete multi-step tasks — with permissions and human approval built in.',
    description:
      'AI agents combine a language model with tools — search, databases, forms and APIs — to complete multi-step work. We design agents with narrow, well-defined jobs, explicit permissions, audit logs and human approval for anything that matters.',
    capabilities: [
      { title: 'Workflow automation', description: 'Agents that gather information, fill forms and prepare drafts.' },
      { title: 'Tool integration', description: 'Secure connections to your systems through APIs.' },
      { title: 'Human-in-the-loop', description: 'Approval steps before actions with real consequences.' },
      { title: 'Monitoring', description: 'Logs and evaluations that show what an agent did and why.' },
    ],
    useCases: ['Admissions and recruitment screening support', 'Research literature triage', 'Internal help-desk assistants', 'Report preparation from multiple sources'],
    tools: ['Function calling', 'Model Context Protocol (MCP)', 'Python', 'Workflow engines', 'REST APIs'],
    services: ['artificial-intelligence', 'software-development'],
    seoTitle: 'AI Agents and Workflow Automation',
    seoDescription: 'AI agents that plan and use tools to automate multi-step work, built with permissions, audit logs and human approval.',
  },
  {
    slug: 'software-engineering',
    title: 'Software Engineering',
    short: 'Software',
    icon: 'code',
    visual: 'software',
    summary: 'Modern web platforms, SaaS products and APIs — secure, fast and built to grow.',
    description:
      'We build web applications, SaaS platforms and APIs with modern, well-supported technology. Our focus is clean architecture, security, accessibility and performance, with automated testing and deployment so products can evolve safely.',
    capabilities: [
      { title: 'Web and SaaS platforms', description: 'Responsive applications with accounts, roles and dashboards.' },
      { title: 'APIs and integrations', description: 'Reliable services that connect systems and data.' },
      { title: 'Cloud and DevOps', description: 'Automated builds, tests and deployments on modern cloud platforms.' },
      { title: 'Quality and accessibility', description: 'Testing, performance budgets and WCAG accessibility.' },
    ],
    useCases: ['Recruitment and career platforms', 'Institution portals and admin panels', 'Registration, forms and reporting systems', 'MVPs for startups'],
    tools: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Supabase'],
    services: ['software-development', 'edtech'],
    seoTitle: 'Software Engineering and SaaS Development',
    seoDescription: 'Web platforms, SaaS products and APIs built with React, Next.js, TypeScript and PostgreSQL — secure, fast, accessible and tested.',
  },
  {
    slug: 'scientific-computing',
    title: 'Scientific Computing',
    short: 'Scientific Computing',
    icon: 'sigma',
    visual: 'scientific',
    summary: 'Research software, graph learning and physics-informed models for labs and research teams.',
    description:
      'Rooted in our founder’s doctoral research, we build research software for labs and institutes: reproducible pipelines, graph neural networks for brain connectomics, deep learning for medical imaging, and physics-informed neural networks that respect scientific constraints.',
    capabilities: [
      { title: 'Graph neural networks', description: 'Learning from networks such as brain connectomes.' },
      { title: 'Medical imaging AI', description: 'MRI, fMRI, DTI and MR spectroscopy analysis.' },
      { title: 'Physics-informed ML', description: 'Models constrained by known scientific laws.' },
      { title: 'Reproducible research', description: 'Versioned code, data pipelines and documented experiments.' },
    ],
    useCases: ['Neuroimaging classification studies', 'Benchmarking models on public datasets', 'Research data pipelines and dashboards', 'Thesis and publication support'],
    tools: ['PyTorch Geometric', 'NumPy / SciPy', 'Nilearn', 'Jupyter', 'GPU computing', 'LaTeX'],
    services: ['research-computing'],
    seoTitle: 'Scientific Computing and Research Software',
    seoDescription: 'Research software, graph neural networks, medical imaging AI and physics-informed machine learning for labs and research teams.',
  },
  {
    slug: 'iot-emerging-technologies',
    title: 'IoT & Emerging Technologies',
    short: 'IoT & Emerging Tech',
    icon: 'cpu',
    visual: 'iot',
    summary: 'Connected sensors, edge AI and early-stage quantum research — explored carefully and honestly.',
    description:
      'We are developing IoT solutions that connect sensors to dashboards and edge AI, and we research quantum computing and its integration with AI. These areas are clearly labelled by maturity, so you always know what is available today.',
    capabilities: [
      { title: 'IoT applications', description: 'Sensor data collection, dashboards and alerts (in development).' },
      { title: 'Edge AI', description: 'Running compact models on devices close to the data.' },
      { title: 'Quantum research', description: 'Exploring quantum algorithms and AI integration (research stage).' },
      { title: 'Prototyping', description: 'Proofs of concept to test an idea before investing further.' },
    ],
    useCases: ['Campus and laboratory monitoring', 'Smart energy and environment sensing', 'Edge inference prototypes', 'Quantum computing awareness programmes'],
    tools: ['ESP32', 'Raspberry Pi', 'MQTT', 'Node-RED', 'TinyML', 'Qiskit'],
    services: ['iot', 'quantum-computing'],
    seoTitle: 'IoT, Edge AI and Quantum Research',
    seoDescription: 'IoT applications, edge AI and quantum computing research at UKQAAI Technologies, clearly labelled by maturity.',
  },
]

export const getTechnology = (slug: string) => technologies.find((t) => t.slug === slug)
