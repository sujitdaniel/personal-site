// All the words on the site live here, so you can edit them without touching layout code.

export const person = {
  name: 'Sujit Daniel',
  roles: ['Machine Learning Engineer'],
  // First line under the name on the home page.
  tagline: 'I am a Machine Learning Engineer at the University of Arizona College of Medicine.',
  intro:
    "I train deep learning models on medical imaging, run statistical analyses on clinical data, and post-train large language models on clinical text with SFT, DPO and GRPO.",
  intro2:
    'I have also built LLM agents, computer vision for a NASA-funded project at Steward Observatory, a compiler in MLIR, and product code at a startup. B.S. in Computer Science, minor in Mathematics, UArizona 2026.',
  location: 'Tucson, Arizona',
  // Email is split so simple scrapers can't read it. It's put back together in the browser.
  emailUser: 'sujitdaniel823',
  emailDomain: 'gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/sujitdaniel' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sujitdaniel' },
  ],
};

export const research = {
  title: 'Deep Segmentation of White Matter Hyperintensities Without Manual Tracing',
  authors: 'S. Daniel et al.',
  status: 'In preparation, 2026',
  summary:
    'White matter hyperintensities are small bright spots on FLAIR MRI that track with stroke risk, dementia and aging. Tracing them by hand takes hours per scan. I train 3D convolutional networks (nnU-Net and MONAI on PyTorch) that find them automatically, on GPU pipelines I built for the Puma HPC cluster.',
  metric: { value: '0.883', label: 'Dice vs. expert annotations' },
  stack: ['PyTorch', 'MONAI', 'nnU-Net', 'CUDA', 'Slurm', 'SimpleITK'],
};

export type Project = {
  title: string;
  kind: string;
  dates: string;
  result: string;
  points: string[];
  stack: string[];
  badge?: string;
  link?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    title: 'White matter lesion segmentation',
    kind: 'Medical imaging · UArizona College of Medicine',
    dates: '2026',
    badge: 'Paper in prep',
    result: '0.883 Dice against expert annotations',
    points: [
      '3D convolutional networks that find white matter hyperintensities on brain MRI without anyone tracing them by hand.',
      'GPU training and inference pipelines on the Puma HPC cluster with CUDA and Slurm.',
      'Preprocessing for multimodal MRI and statistical analysis of the results against clinical data in Python and R.',
    ],
    stack: ['PyTorch', 'MONAI', 'nnU-Net', 'CUDA', 'Slurm'],
  },
  {
    title: 'Earnings Intelligence Agent',
    kind: 'LLM · RAG',
    dates: '2026',
    result: '90% Precision@5 on 18 questions, 37% lower input cost',
    points: [
      'Indexes SEC 10-Q filings from EDGAR in pgvector, embedded with voyage-finance-2.',
      'A Claude agent retrieves passages by cosine similarity and cites its sources when it compares companies.',
      'Context optimization cut input costs by 37%.',
    ],
    stack: ['Python', 'Claude API', 'FastAPI', 'pgvector', 'Voyage AI', 'Docker'],
  },
  {
    title: 'Heliostat calibration with computer vision',
    kind: 'Computer vision · Steward Observatory',
    dates: '2023–2025',
    result: 'Sub-degree RMS pointing error from 27 reference points',
    points: [
      'Camera-based calibration for solar heliostats, part of a NASA-funded project.',
      'Extracts 154 features per image and fits pointing from 27 reference points.',
      'C++ and Python with OpenCV; reproducible runs on the El Gato HPC cluster, presented to the funders.',
    ],
    stack: ['C++', 'Python', 'OpenCV', 'Raspberry Pi', 'HPC'],
  },
  {
    title: 'NetOpt: an MLIR compiler for packet processing',
    kind: 'Compilers · Systems',
    dates: '2026',
    result: 'Lock-free queue at 15.6M+ items/s, 16 FileCheck tests passing',
    points: [
      'An MLIR framework that spreads packet processing across CPU cores.',
      'A lock-free C++17 queue, tested with 1 to 8 consumers.',
      'Compiler passes that remove unused queues and parallelize affine loops only when it is safe.',
    ],
    stack: ['C++17', 'MLIR', 'TableGen', 'CMake'],
    link: { label: 'Code', href: 'https://github.com/sujitdaniel/mlir-netopt' },
  },
  {
    title: 'Stock direction and volatility targeting',
    kind: 'Statistics · Finance · CSC 480',
    dates: '2026',
    badge: 'Paper',
    result: 'Volatility targeting cut mean max drawdown from 33% to 14%',
    points: [
      'Seven classifiers, 126 runs on AAPL, MSFT and GOOGL (2018–2024), with chronological splits and training-only scaling so nothing leaks from the future.',
      'Direction accuracy averaged 50.6%, about a coin flip. Bootstrap confidence intervals show the Sharpe differences are not significant.',
      'Backtests with transaction costs show the real value is risk control: volatility-targeted sizing halved drawdowns.',
    ],
    stack: ['Python', 'scikit-learn', 'pandas', 'yfinance', 'matplotlib'],
    link: { label: 'Read the paper', href: '/papers/stock-direction-prediction-daniel.pdf' },
  },
  {
    title: 'NYC 311 Escalation (iOS app)',
    kind: 'iOS · Civic data',
    dates: '',
    result: 'Overdue cases tagged against P50/P80/P90 resolution times from NYC Open Data',
    points: [
      'A SwiftUI app that finds overdue New York City 311 complaints and helps people escalate them.',
      'Map, analytics, a daily digest, drafted escalation emails and one-page PDF reports; works offline from a Core Data cache.',
    ],
    stack: ['Swift', 'SwiftUI', 'Core Data', 'MapKit', 'PDFKit'],
    link: { label: 'Code', href: 'https://github.com/sujitdaniel/NYC-311-Escalation-iOS-App' },
  },
  {
    title: 'Machine learning from scratch',
    kind: 'Coursework · CSC 480 Principles of Machine Learning',
    dates: '2026',
    result: 'A two-layer neural net in NumPy reaching 50.7% validation accuracy on 10-class CIFAR-10',
    points: [
      'Implemented k-NN, perceptron, logistic and linear regression, and a decision tree with entropy and information gain.',
      'PCA, maximum likelihood estimation and gradient descent, with paired t-tests to compare models.',
    ],
    stack: ['Python', 'NumPy', 'CVXPY', 'matplotlib'],
  },
];

export const papers = [
  {
    title: 'Stock Price Movement Prediction Using Machine Learning',
    authors: 'S. Daniel',
    venue: 'CSC 480 course paper, University of Arizona',
    year: '2026',
    href: '/papers/stock-direction-prediction-daniel.pdf',
  },
];

export const highlights = [
  { value: '0.883', label: 'Dice on brain MRI lesion segmentation' },
  { value: '90%', label: 'Precision@5 for my SEC filings RAG agent' },
  { value: '<1°', label: 'RMS pointing error, NASA-funded heliostat CV' },
  { value: '15.6M/s', label: 'items through my lock-free C++ queue' },
];

export type Job = {
  role: string;
  org: string;
  where: string;
  dates: string;
  note?: string;
  points?: string[];
  next?: string;
};

export const experience: Job[] = [
  {
    role: 'Machine Learning Engineer',
    org: 'University of Arizona College of Medicine',
    where: 'Tucson, AZ',
    dates: 'Jun 2026 – now',
    points: [
      'Develop 3D convolutional neural networks for volumetric MRI segmentation using PyTorch, MONAI and nnU-Net.',
      'Build GPU-accelerated training and inference pipelines on the Puma HPC cluster using CUDA and Slurm.',
      'Engineer preprocessing pipelines for multimodal MRI, longitudinal clinical data and biomedical research datasets.',
      'Perform statistical modeling, hypothesis testing and quantitative analysis of clinical datasets in Python and R.',
      'Post-train large language models on clinical data with SFT, DPO and GRPO using custom reward models, with distributed training across GPUs, LLM-as-a-judge evaluation and efficient inference with vLLM.',
    ],
  },
  {
    role: 'AI Engineering Intern',
    org: 'Genmark AI',
    where: 'Seattle, WA',
    dates: 'May – Aug 2025',
    points: [
      'Built a FastAPI service delivering AI-generated LinkedIn comment suggestions in under 2 seconds.',
      'Developed a React and TypeScript Chrome extension for real-time profile analysis and comment generation.',
      'Automated data extraction, post classification and LLM inference with n8n workflows and the OpenAI API.',
    ],
  },
  {
    role: 'Computer Vision Research Assistant',
    org: 'Steward Observatory (NASA-funded)',
    where: 'Tucson, AZ',
    dates: 'Nov 2023 – May 2025',
    points: [
      'Achieved sub-degree RMS pointing error using 27 reference points extracted from 154 features per image.',
      'Developed C++ and Python computer vision software for camera-based heliostat calibration using OpenCV.',
      'Ran reproducible analyses on the El Gato HPC cluster and presented findings to project funders.',
    ],
  },
  {
    role: 'B.S. Computer Science, Minor in Mathematics',
    org: 'University of Arizona',
    where: 'Tucson, AZ',
    dates: '2022 – 2026',
    note: "Dean's List four times. Coursework in machine learning, natural language processing (Linguistics), reinforcement learning, probability, statistics and stochastic calculus.",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'ML', items: ['PyTorch', 'MONAI', 'nnU-Net', 'scikit-learn', 'Hugging Face', 'RAG', 'LLMs'] },
  { group: 'Data', items: ['Python', 'R', 'SQL', 'pandas', 'NumPy', 'SimpleITK', '3D Slicer', 'statistics'] },
  { group: 'Systems', items: ['C++', 'CUDA', 'Slurm', 'Linux', 'Docker', 'AWS', 'PostgreSQL', 'FastAPI'] },
];

/** Turns a title into an anchor id, e.g. "NYC 311 Escalation (iOS app)" → "nyc-311-escalation-ios-app". */
export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
