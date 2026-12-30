import type { IconName } from '@/components/Icon'

/** Research topics shown on the Research page and home page. */
export const researchTopics: { title: string; description: string; icon: IconName }[] = [
  { title: 'Human Brain Connectome Mapping', description: 'Building structural and functional brain networks from diffusion MRI and fMRI for analysis with deep learning.', icon: 'network' },
  { title: 'Graph Neural Networks', description: 'Message-passing and attention models that learn directly from brain networks and other graphs.', icon: 'boxes' },
  { title: 'Schizophrenia Classification', description: 'Connectome-based deep graph models that separate patients from healthy controls.', icon: 'brain' },
  { title: "Alzheimer's Disease Research", description: 'Multimodal graph attention networks for classifying Alzheimer’s disease and controls.', icon: 'heart' },
  { title: 'Medical Imaging', description: 'Learning from MRI, fMRI and DTI with rigorous preprocessing and evaluation.', icon: 'scan' },
  { title: 'Physics-Informed Neural Networks', description: 'Neural networks that embed physical laws, for reliable scientific inference.', icon: 'atom' },
  { title: 'MR Spectroscopy', description: 'Physics-constrained deep learning for MR spectroscopy quantification and classification.', icon: 'flask' },
  { title: 'Scientific Machine Learning', description: 'Combining domain knowledge with data-driven models for trustworthy science.', icon: 'sigma' },
]

export const researchAreas: { title: string; description: string; icon: IconName }[] = [
  { title: 'AI & deep learning research', description: 'Model architectures, training methods and rigorous evaluation for real-world data.', icon: 'brain' },
  { title: 'Medical imaging applications', description: 'Learning from MRI, fMRI, DTI and MR spectroscopy data to support neurological research.', icon: 'scan' },
  { title: 'Brain connectomics', description: 'Graph neural networks on structural and functional brain networks for disorder classification.', icon: 'network' },
  { title: 'Scientific machine learning', description: 'Combining domain knowledge with data-driven models for reliable scientific inference.', icon: 'flask' },
  { title: 'Physics-informed neural networks', description: 'Embedding physical constraints into neural networks, including MR spectroscopy quantification.', icon: 'atom' },
  { title: 'Emerging technology research', description: 'Exploring quantum machine learning and other frontier technologies with a critical eye.', icon: 'orbit' },
]

/**
 * PUBLICATIONS — list only peer-reviewed, verifiable work.
 * These are the founder's academic publications (not company product claims).
 */
export const publications: { title: string; venue: string; year: string; type: string; doi?: string; topics: string[] }[] = [
  { title: 'CST-GCNN: Spatio-Temporal Connectome Graph Network for Schizophrenia Classification', venue: 'IEEE Access', year: '2026', type: 'Journal article', doi: '10.1109/ACCESS.2026.3586749', topics: ['Graph Neural Networks', 'Schizophrenia', 'fMRI'] },
  { title: "Connectome Graph Attention Network (CGAT): A multimodal approach for enhanced classification of Alzheimer's disease controls", venue: 'Results in Engineering', year: '2025', type: 'Journal article', doi: '10.1016/j.rineng.2025.105200', topics: ['Graph Attention', "Alzheimer's", 'Multimodal'] },
  { title: 'Integrating deep learning in brain connectome mapping: Insights from a systematic review', venue: 'International Research Journal of Multidisciplinary Scope (IRJMS), 6(2)', year: '2025', type: 'Systematic review', doi: '10.47857/irjms.2025.v06i02.01953', topics: ['Connectome Mapping', 'Deep Learning'] },
  { title: 'Connectome based schizophrenia prediction using structural connectivity — Deep Graph Neural Network (sc-DGNN)', venue: 'Journal of X-Ray Science and Technology', year: '2024', type: 'Journal article', doi: '10.3233/XST-230426', topics: ['Graph Neural Networks', 'Schizophrenia', 'DTI'] },
  { title: 'fMRI data to connectivity matrices: Building functional connectomes for deep learning models', venue: 'IEEE WIECON-ECE 2024', year: '2024', type: 'Conference paper', topics: ['fMRI', 'Functional Connectome'] },
  { title: 'Diffusion MRI preprocessing for deep learning analysis of brain structural connectivity', venue: '12th International Conference on Advanced Computing (ICoAC), IEEE', year: '2023', type: 'Conference paper', topics: ['Diffusion MRI', 'Structural Connectome'] },
]

export const scholarProfile = 'https://scholar.google.com/citations?user=cV5MPAQAAAAJ'
