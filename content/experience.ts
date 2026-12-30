import type { ExperienceData } from './types';

export const EXPERIENCE_DATA: ExperienceData = {
  roles: [
    {
      role: 'App Development Intern',
      organization: 'Trueiimage Creations',
      period: 'Jul 2026 – Nov 2026',
      location: 'Hyderabad, India',
      bullets: [
        'Built the frontend of a temple-tourism platform in Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS covering 260+ temples, heritage sites, Shakti Peethas, and attractions with search, filters, an interactive India map, and detail pages.',
        'Added 8-language support (English plus Hindi, Tamil, Telugu, Kannada, Malayalam, Bengali, and Marathi) through per-locale content overlays with GSAP transitions.',
        'Enforced quality across all 8 locales with 1,600+ Vitest tests and automated checks for content lint, page-weight budgets, and 3-click reachability of every record.',
      ],
      source: 'yash_dhankhar_resume.pdf (Dec 23, 2026 email copy)',
    },
    {
      role: 'Machine Learning & IoT Research Intern',
      organization: 'Rishihood University',
      period: 'Dec 2025 – Jan 2026',
      location: 'Sonipat, India',
      bullets: [
        'Cut institutional food-waste monitoring lag by 40% by designing and deploying a MicroPython-based IoT data pipeline using ultrasonic sensors for automated pattern detection across meal categories.',
        'Identified weekend dinner periods as a 25% lower-waste window by training Logistic Regression and Decision Tree classifiers on structured high-frequency IoT streams.',
      ],
      source: 'yash_dhankhar_resume.pdf (Dec 23, 2026 email copy)',
    },
  ],
  education: {
    degree: 'B.Tech in Computer Science & Artificial Intelligence',
    institution: 'Newton School of Technology, Rishihood University',
    period: 'Aug 2024 – May 2028',
    location: 'Sonipat, India',
    coursework: [
      'Generative AI',
      'Machine Learning',
      'Data Structures & Algorithms',
      'Data Visualization & Analytics',
    ],
    source: 'yash_dhankhar_resume.pdf (Dec 23, 2026 email copy)',
  },
  recognition: [
    {
      title: 'CodeSpire Hackathon — 1st place',
      detail: 'Ranked 1st among 20+ teams with Agent Forge; received an on-site internship offer (not accepted).',
      source: 'yash_dhankhar_resume.pdf (Dec 23, 2026 email copy)',
    },
    {
      title: 'NDA-153 Recommended',
      detail: 'AIR 500 (top ~0.1% nationally).',
      source: 'yash_dhankhar_resume.pdf (Dec 23, 2026 email copy)',
    },
  ],
};
