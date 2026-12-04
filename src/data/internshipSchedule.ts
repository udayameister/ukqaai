/**
 * 90-DAY INTERNSHIP SCHEDULE & SYLLABUS
 * Shown at /careers/engineering-internship/schedule and summarised on the internship page.
 *
 * Structure: 13 weeks / 90 days
 *   Phase 1  Foundations          Weeks 1–2   Days 1–14   (all interns)
 *   Phase 2  Track syllabus       Weeks 3–8   Days 15–56  (one of five tracks)
 *   Phase 3  Guided project       Weeks 9–12  Days 57–84  (all interns)
 *   Phase 4  Final review         Week 13     Days 85–90  (all interns)
 *
 * Video links are free public YouTube courses by independent creators, checked when added.
 * To change a link, edit the `videos` array of the relevant week.
 */

export interface Video {
  title: string
  channel: string
  url: string
  /** Running time as shown on YouTube, or 'Playlist'. Optional. */
  length?: string
}

export interface Week {
  week: number
  days: [number, number]
  title: string
  focus: string
  topics: string[]
  tasks: string[]
  deliverable: string
  videos: Video[]
}

export interface TrackPlan {
  id: string
  /** Must match a track title in data/careers.ts */
  title: string
  short: string
  outcome: string
  weeks: Week[]
  projectIdeas: string[]
}

export interface Phase {
  id: string
  title: string
  weeks: [number, number]
  days: [number, number]
  summary: string
}

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`
const pl = (id: string) => `https://www.youtube.com/playlist?list=${id}`

export const scheduleFacts = {
  totalDays: 90,
  totalWeeks: 13,
  hoursPerWeek: '15–20 hours',
  reviewDay: 'Saturday',
  mode: 'Remote (online)',
}

export const phases: Phase[] = [
  { id: 'foundations', title: 'Foundations', weeks: [1, 2], days: [1, 14], summary: 'Onboarding, developer tools, Git and GitHub, Python and professional working practices. Common to all tracks.' },
  { id: 'track', title: 'Track syllabus', weeks: [3, 8], days: [15, 56], summary: 'Six weeks of structured learning and weekly hands-on assignments in your chosen track.' },
  { id: 'project', title: 'Guided project', weeks: [9, 12], days: [57, 84], summary: 'Design, build, test and deploy a real project with weekly mentor reviews.' },
  { id: 'final', title: 'Final review', weeks: [13, 13], days: [85, 90], summary: 'Final report, presentation with live demo, evaluation and certificate.' },
]

export const weeklyRhythm: { day: string; activity: string }[] = [
  { day: 'Monday', activity: 'Week kick-off: read the plan, set goals in your learning log' },
  { day: 'Tuesday – Thursday', activity: 'Learn from the listed resources and build the weekly assignment' },
  { day: 'Friday', activity: 'Finish the deliverable and push it to GitHub' },
  { day: 'Saturday', activity: 'Online weekly review with your mentor (30–45 minutes)' },
  { day: 'Sunday', activity: 'Rest — no work expected' },
]

/* ------------------------------------------------------------------ */
/* Phase 1 — Foundations (common)                                      */
/* ------------------------------------------------------------------ */

export const foundationWeeks: Week[] = [
  {
    week: 1,
    days: [1, 7],
    title: 'Onboarding, developer tools and Git',
    focus: 'Get set up and learn how professional teams manage code.',
    topics: [
      'Orientation: UKQAAI projects, internship tracks, communication and code of conduct',
      'Setting up VS Code, Python 3 and Git on your computer',
      'Terminal basics: navigating folders, running programs, installing packages',
      'Git fundamentals: repositories, commits, branches, merges and pull requests',
      'Markdown and writing a clear README',
    ],
    tasks: [
      'Create (or tidy) your GitHub profile and a repository named ukqaai-internship-<your-name>',
      'Start a daily learning log (LOG.md) in the repository',
      'Open your first pull request and review one from a fellow intern',
    ],
    deliverable: 'A GitHub repository with a README, learning log and one merged pull request.',
    videos: [
      { title: 'Git and GitHub for Beginners – Crash Course', channel: 'freeCodeCamp.org', url: yt('RGOj5yH7evk') },
      { title: 'Command Line Basics for Beginners – Full Course', channel: 'freeCodeCamp.org', url: yt('mABpAI-pCw0'), length: '45:20' },
      { title: 'How To Write a USEFUL README On Github', channel: 'Learn Fast Make Things', url: yt('E6NO0rgFub4'), length: '8:27' },
    ],
  },
  {
    week: 2,
    days: [8, 14],
    title: 'Python, problem solving and agile working',
    focus: 'Strengthen programming fundamentals and learn how work is planned.',
    topics: [
      'Python refresher: data types, functions, modules, files and exceptions',
      'Virtual environments and pip packages',
      'Breaking down problems, debugging and reading error messages',
      'Writing automated tests with pytest',
      'Agile basics: user stories, tasks, sprints and stand-ups',
    ],
    tasks: [
      'Solve 15 practice problems and commit each solution with a short explanation',
      'Build a small command-line tool (for example a CSV summariser or to-do manager)',
      'Write at least five pytest tests for your tool',
    ],
    deliverable: 'A tested command-line tool with README. Foundations review on Day 14.',
    videos: [
      { title: 'Learn Python – Full Course for Beginners', channel: 'freeCodeCamp.org', url: yt('rfscVS0vtbw') },
      { title: 'Harvard CS50’s Introduction to Programming with Python – Full University Course', channel: 'freeCodeCamp.org', url: yt('nLRL_NcnK-4') },
      { title: 'Pytest Tutorial – How to Test Python Code', channel: 'freeCodeCamp.org', url: yt('cHYq1MRoyI0'), length: '1:28:39' },
      { title: 'What is Scrum? | Agile', channel: 'Telusko', url: yt('oTZd2vo3FQU'), length: '9:47' },
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Phase 2 — Track syllabi (weeks 3–8)                                 */
/* ------------------------------------------------------------------ */

export const trackPlans: TrackPlan[] = [
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence & Machine Learning',
    short: 'AI & ML',
    outcome: 'Build, evaluate and explain machine learning and deep learning models, and create a small generative AI application.',
    weeks: [
      {
        week: 3,
        days: [15, 21],
        title: 'Working with data: NumPy, Pandas and visualisation',
        focus: 'Load, clean and explore real datasets.',
        topics: [
          'NumPy arrays and vectorised operations',
          'Pandas DataFrames: cleaning, filtering, grouping and merging',
          'Charts with Matplotlib and Seaborn',
          'Working in Jupyter and Google Colab',
        ],
        tasks: ['Choose a public dataset (Kaggle or UCI) and carry out exploratory data analysis'],
        deliverable: 'An EDA notebook with at least eight charts and written observations.',
        videos: [
          { title: 'Data Analysis with Python – Full Course for Beginners (NumPy, Pandas, Matplotlib, Seaborn)', channel: 'freeCodeCamp.org', url: yt('r-uOLxNrNk8') },
          { title: 'Complete Python Pandas Data Science Tutorial', channel: 'Keith Galli', url: yt('2uvysYbKdjM') },
        ],
      },
      {
        week: 4,
        days: [22, 28],
        title: 'Machine learning fundamentals',
        focus: 'Understand how models learn and how to measure them honestly.',
        topics: [
          'Supervised and unsupervised learning; regression and classification',
          'Train, validation and test splits; overfitting and the bias–variance trade-off',
          'Metrics: accuracy, precision, recall, F1, ROC-AUC and RMSE',
          'Linear and logistic regression with gradient descent',
        ],
        tasks: ['Implement linear and logistic regression from scratch in NumPy, then compare with scikit-learn'],
        deliverable: 'A notebook comparing your from-scratch models with scikit-learn. Mid-track check on Day 28.',
        videos: [
          { title: 'Machine Learning for Everybody – Full Course', channel: 'freeCodeCamp.org', url: yt('i_LwzRVP7bg') },
          { title: 'Machine Learning (playlist)', channel: 'StatQuest with Josh Starmer', url: pl('PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF'), length: 'Playlist' },
        ],
      },
      {
        week: 5,
        days: [29, 35],
        title: 'Classical ML with scikit-learn',
        focus: 'Build reliable, reproducible training pipelines.',
        topics: [
          'Pre-processing pipelines and feature engineering',
          'Cross-validation and hyperparameter search',
          'Decision trees, random forests and gradient boosting',
          'Clustering with k-means',
        ],
        tasks: ['Build an end-to-end pipeline and compare at least four models in a results table'],
        deliverable: 'A reproducible training script and a one-page model card.',
        videos: [
          { title: 'Scikit-learn Crash Course – Machine Learning Library for Python', channel: 'freeCodeCamp.org', url: yt('0B5eIE_1vpU') },
          { title: 'Decision and Classification Trees, Clearly Explained', channel: 'StatQuest with Josh Starmer', url: yt('_L39rN6gz7Y') },
          { title: 'Random Forests Part 1 – Building, Using and Evaluating', channel: 'StatQuest with Josh Starmer', url: yt('J4Wdy0Wc_xQ') },
        ],
      },
      {
        week: 6,
        days: [36, 42],
        title: 'Neural networks from first principles',
        focus: 'Understand exactly what happens inside a neural network.',
        topics: [
          'Neurons, layers and activation functions',
          'Loss functions, gradient descent and backpropagation',
          'Regularisation: dropout, weight decay and early stopping',
        ],
        tasks: ['Build and train a small multilayer perceptron in NumPy on MNIST, with training and validation curves'],
        deliverable: 'A from-scratch neural network notebook with plots and a short explanation of backpropagation.',
        videos: [
          { title: 'Neural networks (playlist)', channel: '3Blue1Brown', url: pl('PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi'), length: 'Playlist' },
          { title: 'The spelled-out intro to neural networks and backpropagation: building micrograd', channel: 'Andrej Karpathy', url: yt('VMj-3S1tku0') },
        ],
      },
      {
        week: 7,
        days: [43, 49],
        title: 'Deep learning with PyTorch',
        focus: 'Train modern deep learning models on a GPU.',
        topics: [
          'Tensors, datasets, data loaders and the training loop',
          'Convolutional neural networks for images',
          'Transfer learning with pre-trained models',
          'Using free GPUs on Google Colab and tracking experiments',
        ],
        tasks: ['Fine-tune a pre-trained CNN for an image classification problem and analyse its errors'],
        deliverable: 'A trained model with an evaluation report and confusion matrix.',
        videos: [
          { title: 'PyTorch for Deep Learning & Machine Learning – Full Course', channel: 'freeCodeCamp.org', url: yt('V_xro1bcAuA') },
          { title: 'Neural Networks: Zero to Hero (playlist)', channel: 'Andrej Karpathy', url: pl('PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ'), length: 'Playlist' },
        ],
      },
      {
        week: 8,
        days: [50, 56],
        title: 'Generative AI and large language models',
        focus: 'Build a useful, responsible generative AI application.',
        topics: [
          'Tokens, embeddings, attention and transformers',
          'Prompting and using Hugging Face models',
          'Retrieval-augmented generation (RAG) with a vector store',
          'Responsible AI: bias, privacy and hallucinations',
        ],
        tasks: ['Build a RAG question-answering assistant over a set of documents and test it on 20 questions'],
        deliverable: 'A working RAG demo with an evaluation table. Track assessment on Day 56.',
        videos: [
          { title: 'Intro to Large Language Models (1-hour talk)', channel: 'Andrej Karpathy', url: yt('zjkBMFhNj_g') },
          { title: 'Transformers, the tech behind LLMs | Deep Learning Chapter 5', channel: '3Blue1Brown', url: yt('wjZofJX0v4M') },
          { title: 'Learn RAG From Scratch – Python AI Tutorial from a LangChain Engineer', channel: 'freeCodeCamp.org', url: yt('sVcwVQRHIc8'), length: '2:33:11' },
          { title: 'Hugging Face Course (playlist)', channel: 'Hugging Face', url: pl('PLo2EIpI_JMQvWfQndUesu0nPBAtZ9gP1o'), length: 'Playlist' },
        ],
      },
    ],
    projectIdeas: [
      'Faculty–job matching using text embeddings (AcadexMatch-style)',
      'Classifier that tags exam questions by Bloom’s taxonomy level',
      'Plant or crop disease detection from leaf images',
      'RAG assistant that answers questions from college regulations',
    ],
  },
  {
    id: 'web',
    title: 'Full-Stack Web Development',
    short: 'Full-Stack Web',
    outcome: 'Design, build and deploy a secure full-stack web application with a database, authentication and CI.',
    weeks: [
      {
        week: 3,
        days: [15, 21],
        title: 'HTML, CSS and responsive design',
        focus: 'Build accessible pages that work on every screen size.',
        topics: [
          'Semantic HTML and accessibility basics',
          'CSS box model, Flexbox and Grid',
          'Responsive layouts and mobile-first design',
          'Forms and validation',
        ],
        tasks: ['Build a responsive three-page personal portfolio site'],
        deliverable: 'Your portfolio deployed on GitHub Pages.',
        videos: [
          { title: 'Learn HTML & CSS – Full Course for Beginners', channel: 'freeCodeCamp.org', url: yt('a_iQb1lnAEQ'), length: '5:21:44' },
        ],
      },
      {
        week: 4,
        days: [22, 28],
        title: 'JavaScript essentials',
        focus: 'Add interactivity and talk to web APIs.',
        topics: [
          'Variables, functions, arrays and objects; modern ES6+ syntax',
          'The DOM and events',
          'Asynchronous code: promises, async/await and fetch',
          'JavaScript modules',
        ],
        tasks: ['Build an interactive app that uses a public API (for example a quiz or weather app)'],
        deliverable: 'A JavaScript app consuming a public API. Mid-track check on Day 28.',
        videos: [
          { title: 'JavaScript Programming – Full Course', channel: 'freeCodeCamp.org', url: yt('jS4aFq5-91M') },
        ],
      },
      {
        week: 5,
        days: [29, 35],
        title: 'React and TypeScript',
        focus: 'Build component-based single-page applications.',
        topics: [
          'Components, props and state',
          'Hooks: useState, useEffect and custom hooks',
          'Forms, routing and data fetching',
          'TypeScript basics for safer code',
        ],
        tasks: ['Rebuild your Week 4 app in React with Vite, adding routing and TypeScript'],
        deliverable: 'A React single-page app with at least three routes.',
        videos: [
          { title: 'React Course – Beginner’s Tutorial for React JavaScript Library', channel: 'freeCodeCamp.org', url: yt('bMknfKXIFA8') },
          { title: 'TypeScript in 100 Seconds', channel: 'Fireship', url: yt('zQnBQ4tB3ZA') },
        ],
      },
      {
        week: 6,
        days: [36, 42],
        title: 'Back end with Node.js, Express and REST APIs',
        focus: 'Build the server side of a web application.',
        topics: [
          'REST API design: resources, methods and status codes',
          'Express routing, middleware, validation and error handling',
          'Authentication concepts: sessions and JWT',
          'Environment variables and keeping secrets safe',
        ],
        tasks: ['Build a REST API with full create, read, update and delete operations'],
        deliverable: 'A documented API with a request collection (Postman or Thunder Client).',
        videos: [
          { title: 'Node.js and Express.js – Full Course', channel: 'freeCodeCamp.org', url: yt('Oe421EPjeBE') },
          { title: 'What Is REST API? Examples And How To Use It', channel: 'ByteByteGo', url: yt('-mN3VyJuCjM'), length: '5:21' },
        ],
      },
      {
        week: 7,
        days: [43, 49],
        title: 'Databases, SQL and authentication',
        focus: 'Store data safely and let users sign in.',
        topics: [
          'Relational data modelling and SQL',
          'Joins, indexes and transactions in PostgreSQL',
          'Supabase: authentication and row-level security',
          'Protecting user data',
        ],
        tasks: ['Connect your API or React app to PostgreSQL/Supabase and add sign-in'],
        deliverable: 'A full-stack app with authentication and persistent data.',
        videos: [
          { title: 'SQL Tutorial – Full Database Course for Beginners', channel: 'freeCodeCamp.org', url: yt('HXV3zeQKqGY') },
          { title: 'Supabase Full Course – Become a Supabase Pro in 1.5 Hours', channel: 'PedroTech', url: yt('kyphLGnSz6Q'), length: '1:26:40' },
        ],
      },
      {
        week: 8,
        days: [50, 56],
        title: 'Next.js, testing and deployment',
        focus: 'Ship production-quality web apps.',
        topics: [
          'Next.js: server rendering and static generation',
          'Testing basics and continuous integration with GitHub Actions',
          'Containers with Docker',
          'Deployment, performance and SEO with Lighthouse',
        ],
        tasks: ['Deploy your full-stack app with a CI pipeline and improve its Lighthouse scores'],
        deliverable: 'A live URL with a Lighthouse report. Track assessment on Day 56.',
        videos: [
          { title: 'Next.js in 100 Seconds // Plus Full Beginner’s Tutorial', channel: 'Fireship', url: yt('Sklc_fQBmcs') },
          { title: 'Docker Tutorial for Beginners [Full Course in 3 Hours]', channel: 'TechWorld with Nana', url: yt('3c-iBn73dDE'), length: '2:46:15' },
        ],
      },
    ],
    projectIdeas: [
      'A new feature for AcadexMatch, such as a job-alerts dashboard',
      'College event registration portal with an admin panel and reports',
      'Attendance tracker as an installable web app (PWA)',
      'Internship and placement tracker for a department',
    ],
  },
  {
    id: 'research',
    title: 'Research & Scientific Computing',
    short: 'Research',
    outcome: 'Run reproducible experiments in medical imaging and graph learning, and write them up in a research paper format.',
    weeks: [
      {
        week: 3,
        days: [15, 21],
        title: 'Scientific Python and reproducible research',
        focus: 'Work the way research labs expect.',
        topics: [
          'NumPy, SciPy and Matplotlib for scientific work',
          'Jupyter notebooks and clean project structure',
          'Reproducibility: environments, random seeds and data versioning',
        ],
        tasks: ['Reproduce a figure from a simple published result or public dataset'],
        deliverable: 'A reproducible notebook with an environment file anyone can run.',
        videos: [
          { title: 'Python NumPy Tutorial for Beginners', channel: 'freeCodeCamp.org', url: yt('QUT1VHiLmmI') },
          { title: 'Data Analysis with Python – Full Course for Beginners', channel: 'freeCodeCamp.org', url: yt('r-uOLxNrNk8') },
        ],
      },
      {
        week: 4,
        days: [22, 28],
        title: 'Statistics and experimental design',
        focus: 'Draw conclusions you can defend.',
        topics: [
          'Distributions, confidence intervals and effect sizes',
          'Hypothesis testing and p-values',
          'Multiple comparisons and small-sample pitfalls',
          'Designing fair comparisons between models',
        ],
        tasks: ['Statistically compare two models or two groups on a real dataset'],
        deliverable: 'A short statistics report. Mid-track check on Day 28.',
        videos: [
          { title: 'Statistics Fundamentals (playlist)', channel: 'StatQuest with Josh Starmer', url: pl('PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9'), length: 'Playlist' },
          { title: 'Hypothesis Testing and The Null Hypothesis, Clearly Explained', channel: 'StatQuest with Josh Starmer', url: yt('0oc49DyA3hU'), length: '14:41' },
          { title: 'p-values: What they are and how to interpret them', channel: 'StatQuest with Josh Starmer', url: yt('vemZtEM63GY'), length: '11:21' },
        ],
      },
      {
        week: 5,
        days: [29, 35],
        title: 'Literature review and research skills',
        focus: 'Find, read and organise research papers efficiently.',
        topics: [
          'Searching Google Scholar, PubMed and arXiv',
          'How to read a paper in several passes',
          'Reference management with Zotero',
          'Identifying research gaps; research ethics and data privacy',
        ],
        tasks: ['Prepare an annotated bibliography of 10–15 papers on your assigned topic'],
        deliverable: 'A literature matrix and a two-page review.',
        videos: [
          { title: 'Stanford CS230 Lecture 8 – Career Advice / Reading Research Papers', channel: 'Stanford Online', url: yt('733m6qBH-jI'), length: '1:04:48' },
          { title: 'How To Read Research Papers Effectively', channel: 'Prof. David Stuckler', url: yt('WVv2jWXW0K4'), length: '9:43' },
          { title: 'How To Use Zotero (A Complete Beginner’s Guide)', channel: 'Steven Bradburn', url: yt('JG7Uq_JFDzE'), length: '12:41' },
        ],
      },
      {
        week: 6,
        days: [36, 42],
        title: 'Deep learning for medical imaging',
        focus: 'Apply deep learning to MRI and other medical images responsibly.',
        topics: [
          'Medical image formats (DICOM, NIfTI) and pre-processing',
          'CNNs and U-Net for classification and segmentation',
          'Evaluation with Dice score; avoiding data leakage between patients',
        ],
        tasks: ['Train a segmentation or classification model on a public medical imaging dataset'],
        deliverable: 'An experiment notebook with metrics and error analysis.',
        videos: [
          { title: 'Daniel Rueckert: “Deep learning in medical imaging”', channel: 'Institute for Pure & Applied Mathematics (IPAM)', url: yt('_p8vFSUesNs'), length: '41:36' },
          { title: 'The U-Net (actually) explained in 10 minutes', channel: 'rupert ai', url: yt('NhdzGfB1q74'), length: '10:31' },
          { title: 'PyTorch Image Segmentation Tutorial with U-NET: everything from scratch', channel: 'Aladdin Persson', url: yt('IHq1t7NxS8k'), length: '51:54' },
        ],
      },
      {
        week: 7,
        days: [43, 49],
        title: 'Graph neural networks and brain connectomics',
        focus: 'Model brain networks as graphs.',
        topics: [
          'Representing brain data as graphs: regions as nodes, connectivity as edges',
          'Message passing, GCN and GAT',
          'Graph classification with PyTorch Geometric',
        ],
        tasks: ['Train a GNN baseline on a benchmark graph dataset, then on a connectome-style dataset'],
        deliverable: 'A GNN results table comparing at least two architectures.',
        videos: [
          { title: 'Intro to graph neural networks (ML Tech Talks)', channel: 'TensorFlow', url: yt('8owQBFAHw7E') },
          { title: 'Stanford CS224W: Machine Learning with Graphs (2023) – Graph Neural Networks', channel: 'Stanford Online', url: yt('ZfK4FDk9uy8'), length: '1:16:18' },
          { title: 'Graph Neural Networks (playlist)', channel: 'DeepFindr', url: pl('PLV8yxwGOxvvoNkzPfCx2i8an--Tkt7O8Z'), length: 'Playlist' },
        ],
      },
      {
        week: 8,
        days: [50, 56],
        title: 'Experiments and scientific writing',
        focus: 'Turn results into a clear research write-up.',
        topics: [
          'Experiment tracking, ablation studies and fair baselines',
          'Publication-quality figures',
          'LaTeX and Overleaf with the IEEE template',
          'Structure of a research paper and citing correctly',
        ],
        tasks: ['Write a four- to six-page draft of your Week 6–7 results in the IEEE template'],
        deliverable: 'An Overleaf draft paper. Track assessment on Day 56.',
        videos: [
          { title: 'Learn Overleaf in 6 Minutes – a Tutorial for Beginners', channel: 'Dr. Marc Zimmer', url: yt('xcTN4F3l9Ds'), length: '6:45' },
          { title: 'How to Write a Great Research Paper', channel: 'Microsoft Research', url: yt('WP-FkUaOcOM'), length: '1:02:58' },
        ],
      },
    ],
    projectIdeas: [
      'Benchmark graph neural networks on a public brain connectome dataset',
      'Reproduce and extend a published medical imaging result',
      'Physics-informed neural network for a simple scientific problem',
      'Open-source pre-processing pipeline for public neuroimaging data',
    ],
  },
  {
    id: 'analytics',
    title: 'Data Analytics & Visualisation',
    short: 'Data Analytics',
    outcome: 'Turn raw data into reliable insights, interactive dashboards and clear reports for decision-makers.',
    weeks: [
      {
        week: 3,
        days: [15, 21],
        title: 'Spreadsheets for analysis',
        focus: 'Use Excel or Google Sheets like an analyst.',
        topics: [
          'Cleaning data, formulas and lookups (XLOOKUP)',
          'Pivot tables and pivot charts',
          'Conditional formatting and data validation',
        ],
        tasks: ['Analyse a sales or college dataset and summarise the findings'],
        deliverable: 'A workbook with pivot tables, charts and a one-page summary.',
        videos: [
          { title: 'Excel for Data Analytics – Full Course for Beginners', channel: 'Luke Barousse', url: yt('pCJ15nGFgVg'), length: '10:59:43' },
          { title: 'Microsoft Excel Tutorial for Beginners – Full Course', channel: 'freeCodeCamp.org', url: yt('Vl0H-qTclOg'), length: '2:26:10' },
        ],
      },
      {
        week: 4,
        days: [22, 28],
        title: 'SQL for analytics',
        focus: 'Answer business questions directly from a database.',
        topics: [
          'SELECT, filtering and sorting',
          'Joins and GROUP BY aggregations',
          'Common table expressions and window functions',
        ],
        tasks: ['Answer 25 business questions in SQL on a sample database'],
        deliverable: 'A SQL file with queries and results. Mid-track check on Day 28.',
        videos: [
          { title: 'SQL Tutorial – Full Database Course for Beginners', channel: 'freeCodeCamp.org', url: yt('HXV3zeQKqGY') },
        ],
      },
      {
        week: 5,
        days: [29, 35],
        title: 'Python and Pandas for analysis',
        focus: 'Clean and explore data at scale with code.',
        topics: [
          'Loading, cleaning and reshaping data in Pandas',
          'Handling missing values and outliers',
          'Merging datasets and exploratory data analysis',
        ],
        tasks: ['Complete an end-to-end exploratory analysis of a Kaggle or data.gov.in dataset'],
        deliverable: 'An EDA notebook with documented insights.',
        videos: [
          { title: 'Complete Python Pandas Data Science Tutorial', channel: 'Keith Galli', url: yt('2uvysYbKdjM') },
          { title: 'Data Analysis with Python – Full Course for Beginners', channel: 'freeCodeCamp.org', url: yt('r-uOLxNrNk8') },
        ],
      },
      {
        week: 6,
        days: [36, 42],
        title: 'Statistics for decisions',
        focus: 'Know when a difference is real.',
        topics: [
          'Descriptive statistics, distributions and sampling',
          'Hypothesis testing and A/B testing',
          'Correlation versus causation',
        ],
        tasks: ['Analyse an A/B test and recommend a decision'],
        deliverable: 'A one-page statistics memo.',
        videos: [
          { title: 'Statistics Fundamentals (playlist)', channel: 'StatQuest with Josh Starmer', url: pl('PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9'), length: 'Playlist' },
          { title: 'p-values: What they are and how to interpret them', channel: 'StatQuest with Josh Starmer', url: yt('vemZtEM63GY'), length: '11:21' },
        ],
      },
      {
        week: 7,
        days: [43, 49],
        title: 'Dashboards with Power BI or Tableau',
        focus: 'Build interactive dashboards people actually use.',
        topics: [
          'Data modelling and relationships',
          'DAX measures and KPIs',
          'Interactivity: filters, slicers and drill-downs',
          'Dashboard layout and design',
        ],
        tasks: ['Build an interactive dashboard for a real dataset'],
        deliverable: 'A dashboard file with screenshots and a short user guide.',
        videos: [
          { title: 'Learn Power BI in Under 3 Hours | Formatting, Visualizations, Dashboards + Full Project', channel: 'Alex The Analyst', url: yt('I0vQ_VLZTWg'), length: '2:05:18' },
          { title: 'Learn Tableau in 15 minutes and create your first report', channel: 'Chandoo', url: yt('tNLp_JVipoQ'), length: '16:11' },
        ],
      },
      {
        week: 8,
        days: [50, 56],
        title: 'Data storytelling and reporting',
        focus: 'Communicate insights clearly to decision-makers.',
        topics: [
          'Choosing the right chart and removing clutter',
          'Building a narrative and executive summary',
          'Automating recurring reports with Python',
        ],
        tasks: ['Present your key insights to your mentor'],
        deliverable: 'A ten-slide insight report. Track assessment on Day 56.',
        videos: [
          { title: 'Storytelling with Data | Cole Nussbaumer Knaflic | Talks at Google', channel: 'Talks at Google', url: yt('8EMW7io4rSI') },
        ],
      },
    ],
    projectIdeas: [
      'Student performance analytics dashboard',
      'Campus placement statistics analysis and report',
      'Sales dashboard for a local business',
      'Public health or agriculture analysis using data.gov.in',
    ],
  },
  {
    id: 'iot',
    title: 'IoT & Embedded Applications',
    short: 'IoT & Embedded',
    outcome: 'Build connected sensor devices that send data to cloud dashboards and run simple machine learning at the edge.',
    weeks: [
      {
        week: 3,
        days: [15, 21],
        title: 'Electronics and Arduino basics',
        focus: 'Build and program your first circuits.',
        topics: [
          'Voltage, current, resistance and Ohm’s law',
          'Breadboards, digital and analogue input/output, PWM',
          'The serial monitor and electrical safety',
          'No hardware yet? Use the free Wokwi or Tinkercad simulators',
        ],
        tasks: ['Build LED, push-button and potentiometer circuits'],
        deliverable: 'Three working circuits (real or simulated) with code and photos or screenshots.',
        videos: [
          { title: 'Ohms Law Explained – The basics circuit theory', channel: 'The Engineering Mindset', url: yt('HsLLq6Rm5tU'), length: '10:00' },
          { title: 'Arduino Course for Beginners – Open-Source Electronics Platform', channel: 'freeCodeCamp.org', url: yt('zJ-LqeX_fLU') },
          { title: 'Arduino Tutorial 1: Setting Up and Programming the Arduino for Absolute Beginners', channel: 'Paul McWhorter', url: yt('fJWR7dBuc18'), length: '23:50' },
        ],
      },
      {
        week: 4,
        days: [22, 28],
        title: 'Sensors and actuators',
        focus: 'Measure the physical world and act on it.',
        topics: [
          'Temperature/humidity, ultrasonic and light sensors',
          'Servos and relays',
          'I2C and SPI communication; calibration and debouncing',
        ],
        tasks: ['Build an environmental monitor that reads at least two sensors'],
        deliverable: 'A sensor logger with documented wiring. Mid-track check on Day 28.',
        videos: [
          { title: 'Arduino Tutorial 50: How to Connect and Use the DHT11 Temperature and Humidity Sensor', channel: 'Paul McWhorter', url: yt('-AvF2TsB2GI'), length: '29:02' },
          { title: 'Arduino Tutorial 53: Understanding and Connecting the HC-SR04 Sensor', channel: 'Paul McWhorter', url: yt('M-UKXCUI0rE'), length: '40:32' },
        ],
      },
      {
        week: 5,
        days: [29, 35],
        title: 'ESP32 and wireless connectivity',
        focus: 'Put your device on the network.',
        topics: [
          'ESP32 set-up and programming',
          'Wi-Fi, HTTP and a web server running on the device',
          'Low-power operation',
        ],
        tasks: ['Serve live sensor readings from an ESP32 over Wi-Fi'],
        deliverable: 'An ESP32 web dashboard showing live readings.',
        videos: [
          { title: 'Introduction to ESP32 – Getting Started', channel: 'DroneBot Workshop', url: yt('xPlN_Tk3VLQ') },
        ],
      },
      {
        week: 6,
        days: [36, 42],
        title: 'MQTT and cloud dashboards',
        focus: 'Stream device data to the cloud.',
        topics: [
          'MQTT publish/subscribe, brokers and QoS',
          'ThingSpeak cloud logging',
          'Node-RED dashboards and alerts',
        ],
        tasks: ['Send sensor data to the cloud, show it on a dashboard and trigger an alert'],
        deliverable: 'A live cloud dashboard with alerting.',
        videos: [
          { title: 'What is MQTT and How It Works', channel: 'Rui Santos', url: yt('EIxdz-2rhLs'), length: '4:05' },
          { title: 'Connect to ThingSpeak (ESP32 + Arduino series)', channel: 'Simply Explained', url: yt('F1fQ8m3S8-4'), length: '9:04' },
          { title: 'What is Node-RED and How Can I Use it to Create IoT Applications?', channel: 'RealPars', url: yt('pVb6Vq84ovg'), length: '15:24' },
        ],
      },
      {
        week: 7,
        days: [43, 49],
        title: 'Raspberry Pi and edge gateways',
        focus: 'Use Linux computers at the edge.',
        topics: [
          'Raspberry Pi set-up and Linux essentials',
          'Python GPIO and camera basics',
          'Running the Pi as an MQTT gateway with local storage',
        ],
        tasks: ['Build a Pi gateway that collects ESP32 data over MQTT and stores it in SQLite'],
        deliverable: 'A gateway service that starts automatically on boot.',
        videos: [
          { title: 'How to Get Started with Raspberry Pi (Complete Beginner’s Guide)', channel: 'Learn Linux TV', url: yt('3zEzh5-f4KA'), length: '22:17' },
          { title: 'Introduction to Linux – Full Course for Beginners', channel: 'freeCodeCamp.org', url: yt('sWbUDq4S6Y8'), length: '6:07:32' },
        ],
      },
      {
        week: 8,
        days: [50, 56],
        title: 'Edge AI, security and reliability',
        focus: 'Make devices smart, safe and dependable.',
        topics: [
          'TinyML basics with Edge Impulse',
          'Anomaly detection on sensor data',
          'Device security: credentials and over-the-air updates',
          'Power budgeting and enclosures',
        ],
        tasks: ['Deploy a small machine learning model to a microcontroller or Raspberry Pi'],
        deliverable: 'An edge AI demo video. Track assessment on Day 56.',
        videos: [
          { title: 'Introduction to Edge AI (playlist)', channel: 'Edge Impulse', url: pl('PL7VEa1KauMQppUExiIOfxxk_2ta94EEpd'), length: 'Playlist' },
        ],
      },
    ],
    projectIdeas: [
      'Smart classroom energy monitor',
      'Laboratory equipment usage tracker',
      'Air-quality monitoring station with alerts',
      'Smart irrigation with soil-moisture sensing',
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Phases 3 & 4 — Project and final review (common)                    */
/* ------------------------------------------------------------------ */

export const projectWeeks: Week[] = [
  {
    week: 9,
    days: [57, 63],
    title: 'Project selection and design',
    focus: 'Plan a project that is useful and achievable in four weeks.',
    topics: [
      'Choosing a project from your track’s ideas or proposing your own',
      'Problem statement, requirements and user stories',
      'Architecture or method design, timeline and risks',
      'Setting up a GitHub project board',
    ],
    tasks: ['Write a design document and present it at the weekly review'],
    deliverable: 'An approved design document and project board (approval by Day 63).',
    videos: [
      { title: 'What Is A Design Doc In Software Engineering? (full example)', channel: 'Clément Mihailescu', url: yt('bgHL41e7vgI'), length: '16:05' },
      { title: 'What Is Agile Methodology? | Introduction to Agile Methodology in Six Minutes', channel: 'Simplilearn', url: yt('8eVXTyIZ1Hs'), length: '6:23' },
    ],
  },
  {
    week: 10,
    days: [64, 70],
    title: 'Build sprint 1 — working first version',
    focus: 'Get the core of your project working end to end.',
    topics: [
      'Implementing the core features or baseline model',
      'Small, frequent commits and pull requests',
      'Code review with your mentor',
    ],
    tasks: ['Demonstrate a working first version at the weekly review'],
    deliverable: 'A minimum viable product (MVP) in your repository.',
    videos: [],
  },
  {
    week: 11,
    days: [71, 77],
    title: 'Build sprint 2 — testing and evaluation',
    focus: 'Make it correct, measured and robust.',
    topics: [
      'Completing remaining features',
      'Automated tests, evaluation metrics or hardware tests',
      'Collecting user feedback and fixing issues',
    ],
    tasks: ['Add tests or an evaluation report and fix the issues found'],
    deliverable: 'A feature-complete, tested project.',
    videos: [
      { title: 'Please Learn How To Write Tests in Python… • Pytest Tutorial', channel: 'Tech With Tim', url: yt('EgpLj86ZHFQ'), length: '33:10' },
    ],
  },
  {
    week: 12,
    days: [78, 84],
    title: 'Deployment and documentation',
    focus: 'Make your work usable by others.',
    topics: [
      'Deploying to GitHub Pages, Vercel, Streamlit, Hugging Face Spaces or a device',
      'README, user guide and architecture diagram',
      'Recording a two- to three-minute demo video',
    ],
    tasks: ['Deploy the project and complete all documentation'],
    deliverable: 'Deployed project, documentation and demo video. Code freeze on Day 84.',
    videos: [
      { title: 'Docker Tutorial for Beginners [Full Course in 3 Hours]', channel: 'TechWorld with Nana', url: yt('3c-iBn73dDE'), length: '2:46:15' },
      { title: 'Streamlit (Web Application in Python) (playlist)', channel: 'Data Professor', url: pl('PLtqF5YXg7GLmCvTswG32NqQypOuYkPRUE'), length: 'Playlist' },
    ],
  },
  {
    week: 13,
    days: [85, 90],
    title: 'Final report, presentation and certificate',
    focus: 'Present your work professionally.',
    topics: [
      'Final report: abstract, introduction, related work, method, results, conclusion and references',
      'Ten-minute presentation with a live demo',
      'Peer feedback and personal reflection',
    ],
    tasks: ['Submit the final report and deliver your presentation'],
    deliverable: 'Final report and presentation (Day 90). Certificate issued after evaluation.',
    videos: [
      { title: 'How to Give a Great Research Talk', channel: 'Microsoft Research', url: yt('sT_-owjKIbA'), length: '58:41' },
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Milestones, 60-day option and evaluation                            */
/* ------------------------------------------------------------------ */

export const milestones: { day: number; title: string }[] = [
  { day: 7, title: 'GitHub repository and learning log set up' },
  { day: 14, title: 'Foundations review' },
  { day: 28, title: 'Mid-track check' },
  { day: 56, title: 'Track assessment (mid-internship review)' },
  { day: 63, title: 'Project design approved' },
  { day: 84, title: 'Code freeze' },
  { day: 90, title: 'Final presentation and evaluation' },
]

export const sixtyDayPlan: { days: string; plan: string }[] = [
  { days: 'Days 1–14', plan: 'Foundations (Weeks 1–2), same as the 90-day plan' },
  { days: 'Days 15–42', plan: 'Track Weeks 3–6; Weeks 7–8 become optional further learning' },
  { days: 'Days 43–56', plan: 'Smaller guided project: design, build and test (condensed Weeks 9–11)' },
  { days: 'Days 57–60', plan: 'Documentation, final report, presentation and evaluation' },
]

export const evaluation: { item: string; weight: number }[] = [
  { item: 'Weekly deliverables', weight: 30 },
  { item: 'Mid-internship track assessment', weight: 15 },
  { item: 'Final project', weight: 35 },
  { item: 'Final report and presentation', weight: 15 },
  { item: 'Participation and professionalism', weight: 5 },
]

export const certificateRule =
  'A completion certificate is issued to interns who submit the final project and report, present on the final day and score at least 60% overall.'

export const allWeeksFor = (trackId: string): Week[] => {
  const t = trackPlans.find((x) => x.id === trackId) ?? trackPlans[0]
  return [...foundationWeeks, ...t.weeks, ...projectWeeks]
}
