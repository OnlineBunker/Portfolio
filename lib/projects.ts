// Add your real projects here. This file is just data — no logic.

export type Project = {
  name: string
  description: string
  stack: string[]
  github: string
  demo?: string // not evrery project has live link
} 

const projects: Project[] = [
  {
    name: 'Lumi',
    description:
      'A full-stack RAG-powered PDF AI chatbot that lets users upload PDFs and ask questions with accurate page-level citations. Built semantic retrieval pipelines using LangChain, ChromaDB, and Gemini API with real-time conversational responses.',
    stack: [
      'Python',
      'FastAPI',
      'React.js',
      'Node.js',
      'LangChain',
      'ChromaDB',
      'Gemini API',
      'RAG',
    ],
    github: 'https://github.com/OnlineBunker/lumi',
    demo: 'https://lumi-wine-gamma.vercel.app/',
  },

  {
    name: 'Customer Churn Prediction & Retention AI',
    description:
      'An ML + agentic AI system combining churn prediction with LLM-powered retention recommendations. Built a 3-node LangGraph workflow with Groq integration, semantic strategy retrieval, analytics dashboards, and interactive conversational reporting.',
    stack: [
      'Python',
      'Scikit-learn',
      'LangGraph',
      'Groq',
      'Pandas',
      'Plotly',
      'Streamlit',
      'Machine Learning',
    ],
    github: 'https://github.com/OnlineBunker/churn-prediction',
    demo: 'https://churn-prediction-web.streamlit.app',
  },

  {
    name: 'Explainify',
    description:
      'An adaptive AI knowledge explainer that transforms concepts into explanations tailored for kids, students, or experts. Built full-stack prompt orchestration workflows with dynamic response control and audience-aware prompting.',
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'Gemini API',
      'Tailwind CSS',
      'Generative AI',
    ],
    github: 'https://github.com/OnlineBunker/explainify',
    demo: 'https://explainify-drab.vercel.app/',
  },

  {
    name: 'PortfolioOS',
    description:
      'An LLM-powered terminal-style portfolio where visitors interact conversationally to explore projects, skills, and experience. Designed to simulate a developer CLI experience using AI-generated responses.',
    stack: [
      'Next.js',
      'TypeScript',
      'Groq',
      'CSS Modules',
      'LLM',
    ],
    github: 'https://github.com/OnlineBunker',
  },

  {
    name: 'Bunker Reader',
    description:
        'A Chrome extension that transforms cluttered webpages into a clean, distraction-free reading experience inspired by Safari Reader Mode. Built intelligent DOM traversal and heuristic scoring systems to detect article content, generate dynamic tables of contents, filter noise, and render isolated reading overlays with theme controls and smooth navigation.',
    stack: [
        'JavaScript',
        'Chrome Extension',
        'Manifest V3',
        'DOM Traversal',
        'Content Scripts',
        'CSS',
        'UI Engineering',
    ],
    github: 'https://github.com/OnlineBunker/bunker-reader',
  },

  {
    name: 'World Immigration Data Explorer',
    description:
        'An interactive data visualization and analytics dashboard built with Streamlit to explore historical global immigration trends from 1960 to 2024. Includes country comparison tools, statistical distribution analysis using PDF and CDF visualizations, custom plotting controls, and insights into top and bottom immigration patterns across countries.',
    stack: [
        'Python',
        'Streamlit',
        'Pandas',
        'NumPy',
        'Matplotlib',
        'SciPy',
        'Data Visualization',
        'Data Analysis',
    ],
    github: 'https://github.com/OnlineBunker/world-immigration-explorer',
    demo: 'https://global-immigration-dashboard.streamlit.app/'
  },

  {
  name: 'FeeMovie',
  description:
    'A modern movie exploration platform built with React and TMDB API that lets users discover trending, top-rated, and newly released movies with detailed pages, live search, category-based browsing, and integrated movie streaming support. Designed responsive UI layouts with animated sections, dynamic routing, and real-time movie metadata fetching.',
  stack: [
    'React.js',
    'Vite',
    'React Router',
    'TMDB API',
    'JavaScript',
    'CSS3',
    'REST API',
    'Frontend Development',
  ],
  github: 'https://github.com/OnlineBunker/FeeMovie',
  demo: 'https://movies-ten-orcin.vercel.app'
}
]

export default projects