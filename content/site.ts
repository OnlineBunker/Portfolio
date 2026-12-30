import type { SiteContent } from './types';

export const SITE_CONTENT: SiteContent = {
  name: 'Yash Dhankhar',
  location: 'New Delhi, India',
  email: 'yash.dhankhar06@gmail.com',
  githubUrl: 'https://github.com/OnlineBunker',
  linkedinUrl: 'https://www.linkedin.com/in/yash-d-dhankhar',
  eyebrow: 'YASH DHANKHAR · NEW DELHI',
  headline: 'Inference engines, compilers, and verified retrieval.',
  lead: 'CS & AI undergraduate at Newton School of Technology, Rishihood University. I build ML serving and evaluation systems from raw weights up and contribute fixes to open-source Python tooling.',
  metaTitle: 'Yash Dhankhar — Inference Engines, Compilers, and Verified Retrieval',
  metaDescription:
    'Case studies from Yash Dhankhar covering a from-scratch LLM inference engine, a multi-agent systems compiler, a cited RAG pipeline, and 36 merged pull requests across 14 external repositories (measured 2026-12-30).',
  nav: [
    { label: 'Engine', href: '#engine' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Open Source', href: '#open-source' },
    { label: 'Experience', href: '#experience' },
    { label: 'Resume', href: '/resume.pdf' },
    { label: 'Contact', href: '#contact' },
  ],
  contactLead:
    'Direct links to source code, work history, resume, and email.',
  contactLinks: [
    {
      label: 'yash.dhankhar06@gmail.com',
      href: 'mailto:yash.dhankhar06@gmail.com',
      kind: 'email',
    },
    {
      label: 'github.com/OnlineBunker',
      href: 'https://github.com/OnlineBunker',
      kind: 'profile',
    },
    {
      label: 'linkedin.com/in/yash-d-dhankhar',
      href: 'https://www.linkedin.com/in/yash-d-dhankhar',
      kind: 'profile',
      note: 'LinkedIn may prompt automated requests to sign in.',
    },
    {
      label: 'Resume (PDF)',
      href: '/resume.pdf',
      kind: 'profile',
      note: 'Current resume (23 Dec 2026).',
    },
  ],
  states: {
    loadingTitle: 'Loading trace data',
    loadingDetail: 'Preparing the Milestone 3 scheduler replay and case studies.',
    errorTitle: 'This view hit an unexpected problem',
    errorBody:
      'Reloading the section usually clears this. If the issue persists, the source repositories and benchmarks remain available directly on GitHub.',
    errorRetryLabel: 'Try again',
    notFoundCode: '404',
    notFoundTitle: 'Page not found',
    notFoundBody:
      'This address does not map to a page on the site. Return to the main index to read the batching trace and case studies.',
    notFoundActionLabel: 'Back to home',
    heroHydratingLabel: 'Iteration 0 of 42 — ready to scrub',
    heroEmptyLabel:
      'Waiting queue holds 8 prompts across 0 allocated KV blocks (0.00 MB used). Scroll or step forward to begin prefill.',
    heroErrorTitle: 'Interactive timeline unavailable',
    heroErrorBody:
      'The interactive scrub view could not initialize. The measured Milestone 3 comparison from BENCHMARKS.md is shown below instead.',
    openSourceEmptyTitle: 'No matching pull requests',
    openSourceEmptyBody:
      'No merged pull requests match the active repository or language filter.',
    openSourceEmptyResetLabel: 'Reset filter',
  },
};
