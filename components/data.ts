export type Story = { title: string; body: string };
export type Screenshot = { label: string; src: string; alt?: string };
export type Project = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  status: string;
  skills: string[];
  soft: string[];
  sections: Story[];
  architecture: string[];
  architectureNote: string;
  screenshots: Screenshot[];
  github: string | null;
  demo: string | null;
};

export const projects: Project[] = [
  {
    slug: 'cofedmaze',
    name: 'CoFedMaze',
    category: 'Research · Distributed AI',
    tagline: 'Decentralized federated RL without centralizing agent experience.',
    description:
      'A decentralized federated reinforcement learning framework where agents train locally across nodes and share model updates selectively instead of centralizing data.',
    status: 'Research project',
    skills: ['Python', 'PyTorch', 'Reinforcement learning', 'Federated learning', 'PettingZoo', 'Distributed systems'],
    soft: ['Problem-solving', 'Research mindset', 'Adaptability', 'Collaboration'],
    sections: [
      {
        title: 'Problem',
        body: 'Agents face heterogeneous maze tasks—checkpoints, keys, doors, and obstacles—where a single shared policy can hurt local performance. The goal is enabling selective collaboration without centralizing raw experience data.'
      },
      {
        title: 'Approach',
        body: 'Implemented Q-Learning and Value Decomposition Networks (VDN) agents in PettingZoo environments alongside custom GridWorld setups. Nodes connect in a ring topology and use a directed knowledge graph to decide which updates to share.'
      },
      {
        title: 'Implementation',
        body: 'Built the Python and PyTorch pipeline covering local multi-agent training, model evaluation, and TCP-based inter-node communication. At federation boundaries, updates are aggregated selectively using a knowledge score weighing transfer benefit, similarity, latency, and energy.'
      },
      {
        title: 'Iterations & outcome',
        body: 'Refined reward logic, exit co-occupancy handling, and checkpoint evaluation using validation seeds to compare training efficiency across the distributed setup. Delivered a decentralized federated RL framework supporting local training and selective update sharing.'
      }
    ],
    architecture: [
      'Heterogeneous / PettingZoo mazes',
      'Local Q-Learning & VDN agents',
      'Ring communication',
      'Selective update aggregation'
    ],
    architectureNote: 'Nodes train locally and communicate along a ring without a centralized server.',
    screenshots: [],
    github: 'https://github.com/DIPAK-RATHOD/CoFedMaze-A-Federates-learning-approach',
    demo: null
  },
  {
    slug: 'qpgen',
    name: 'QPGen',
    category: 'Generative AI · Software engineering',
    tagline: 'Curriculum-aligned question papers in 30–40 seconds.',
    description:
      'A RAG-based AI question paper automation platform that generates syllabus-aligned papers in 30–40 seconds and serves 250+ users across three roles.',
    status: 'Application project',
    skills: ['Python', 'RAG', 'LLMs', 'ChromaDB', 'BM25', 'Cross-Encoder Reranking', 'Node.js', 'PostgreSQL'],
    soft: ['Problem-solving', 'Product thinking', 'Attention to detail', 'Ownership'],
    sections: [
      {
        title: 'Problem',
        body: 'Preparing curriculum-aligned question papers manually takes hours. General-purpose LLMs often miss board-specific patterns, chapter coverage, and marks distributions.'
      },
      {
        title: 'Approach',
        body: 'Designed a RAG pipeline grounded in textbooks and question banks using hybrid retrieval (dense embeddings + BM25 fused via RRF), cross-encoder reranking, and metadata filtering, constrained by Maharashtra State Board or custom paper patterns.'
      },
      {
        title: 'Implementation',
        body: 'Combined a Node.js/Express backend, PostgreSQL with Prisma, ChromaDB retrieval, an LLM pool, and PDF export via Puppeteer and KaTeX. Added a validation layer to screen generated questions for quality and syllabus relevance across admin, teacher, and student roles.'
      },
      {
        title: 'Outcome',
        body: 'Generates syllabus-aligned question papers in 30–40 seconds—down from hours of manual effort—with student progress tracking, serving 250+ users across three roles.'
      }
    ],
    architecture: [
      'Syllabus & question banks',
      'Hybrid retrieval (dense + BM25 via RRF)',
      'Cross-encoder reranking & LLM',
      'Validation & PDF export'
    ],
    architectureNote: 'End-to-end RAG pipeline from curriculum sources to validated question paper export.',
    screenshots: [
      {
        label: 'Teacher question-generation interface — Step 2: Paper Pattern Mode',
        src: '/screenshots/qpgen-pattern-mode.png',
        alt: 'QPGen teacher interface showing Official Board Pattern for Maharashtra State Board and Customized Pattern Builder'
      },
      {
        label: 'Generated question paper preview (PDF)',
        src: '/screenshots/qpgen-pdf-preview.jpg',
        alt: 'QPGen student PDF preview showing a generated Class 12 Physics question paper'
      }
    ],
    github: 'https://github.com/Majorprojectcodecrafters/Majorproject',
    demo: null
  },
  {
    slug: 'demandiq',
    name: 'DemandIQ',
    category: 'Machine learning · Analytics',
    tagline: 'Product-level demand forecasting and inventory replenishment.',
    description:
      'A retail demand forecasting and inventory optimization system connecting product-level time-series forecasts to stock replenishment and interactive BI dashboards.',
    status: 'Application project',
    skills: ['Python', 'SARIMA', 'XGBoost', 'PyTorch', 'FastAPI', 'PostgreSQL', 'Power BI'],
    soft: ['Analytical thinking', 'Product thinking', 'Problem-solving'],
    sections: [
      {
        title: 'Problem',
        body: 'Retail demand shifts with seasonality, promotions, and product-level trends. Forecasting models require temporal validation before they can guide stock replenishment decisions.'
      },
      {
        title: 'Approach',
        body: 'Developed product-level time-series forecasting models using SARIMA, XGBoost, and PyTorch, applying seasonal analysis, feature engineering, and walk-forward validation for model selection.'
      },
      {
        title: 'Implementation & outcome',
        body: 'Integrated inventory optimization, stock replenishment logic, and interactive Power BI dashboards backed by FastAPI and PostgreSQL.'
      }
    ],
    architecture: [
      'Historical retail sales',
      'Feature engineering & validation',
      'SARIMA / XGBoost / PyTorch',
      'FastAPI, PostgreSQL & Power BI'
    ],
    architectureNote: 'End-to-end pipeline from historical sales data to replenishment recommendations and BI dashboards.',
    screenshots: [],
    github: 'https://github.com/DIPAK-RATHOD/DemandIQ',
    demo: null
  },
  {
    slug: 'smart-traffic',
    name: 'Smart Traffic Management System',
    category: 'Computer Vision · Predictive Modeling',
    tagline: 'Congestion prediction and dynamic vehicle rerouting.',
    description:
      'An AI/ML-driven urban mobility system that predicts congestion, dynamically reroutes vehicles, and runs real-time sensor analytics to cut simulated wait times by ~30%.',
    status: 'Application project',
    skills: ['Python', 'Computer Vision', 'Predictive Modeling', 'Real-Time Analytics', 'SQL'],
    soft: ['Problem-solving', 'Analytical thinking'],
    sections: [
      {
        title: 'Overview',
        body: 'Built an AI/ML-driven urban mobility system that predicts traffic congestion and dynamically reroutes vehicles to reduce bottlenecks.'
      },
      {
        title: 'Implementation',
        body: 'Developed a real-time sensor-data pipeline with traffic anomaly classification and SQL-backed analytics for monitoring traffic flow.'
      },
      {
        title: 'Evaluation & outcome',
        body: 'Evaluated models using accuracy, precision, and recall. Dynamic congestion-aware rerouting cut simulated wait times by ~30%.'
      }
    ],
    architecture: [
      'Real-time sensor data',
      'Anomaly classification',
      'Congestion prediction',
      'Dynamic rerouting & SQL analytics'
    ],
    architectureNote: 'Real-time pipeline from sensor ingestion to rerouting decisions and SQL analytics.',
    screenshots: [],
    github: null,
    demo: null
  }
];

export const skills = [
  { type: 'Technical', name: 'Languages', detail: 'Python, C++, Java, C, SQL', evidence: ['cofedmaze', 'qpgen', 'demandiq', 'smart-traffic'] },
  { type: 'Technical', name: 'Machine Learning & Data', detail: 'Scikit-learn, NumPy, Pandas, Feature Engineering, Model Evaluation', evidence: ['demandiq', 'smart-traffic'] },
  { type: 'Technical', name: 'Deep Learning & CV', detail: 'PyTorch, CNNs, LSTM, GRU, Transformers, OpenCV', evidence: ['cofedmaze', 'demandiq', 'smart-traffic'] },
  { type: 'Technical', name: 'Generative AI & NLP', detail: 'LLMs, LoRA, RAG, LangChain, LangGraph, Embeddings, ChromaDB, Hybrid Retrieval', evidence: ['qpgen'] },
  { type: 'Technical', name: 'Backend & Databases', detail: 'Node.js, Express.js, FastAPI, REST APIs, PostgreSQL', evidence: ['qpgen', 'demandiq'] },
  { type: 'Technical', name: 'Tools', detail: 'Git, Streamlit, Power BI', evidence: ['demandiq'] },
  { type: 'Soft', name: 'Problem-solving', detail: 'Breaking complex challenges into practical steps', evidence: ['cofedmaze', 'qpgen', 'smart-traffic'] },
  { type: 'Soft', name: 'Research mindset', detail: 'Experimentation, validation and critical thinking', evidence: ['cofedmaze'] },
  { type: 'Soft', name: 'Collaboration', detail: 'Working with mentors and research peers', evidence: ['cofedmaze'] },
  { type: 'Soft', name: 'Adaptability', detail: 'Learning unfamiliar approaches through iteration', evidence: ['cofedmaze'] },
  { type: 'Soft', name: 'Product thinking', detail: 'Connecting user needs to system design', evidence: ['qpgen', 'demandiq'] },
  { type: 'Soft', name: 'Attention to detail', detail: 'Validation, structure and documentation', evidence: ['qpgen', 'cofedmaze'] },
  { type: 'Soft', name: 'Communication', detail: 'Explaining technical work and sharing progress', evidence: [] }
];

export const profile = {
  email: 'dipakrathod1511@gmail.com',
  github: 'https://github.com/DIPAK-RATHOD',
  linkedin: 'https://www.linkedin.com/in/dipak-rathod-165b8132b/',
  resume: '/resume.pdf'
};
