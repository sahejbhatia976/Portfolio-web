export interface ExperienceItem {
  id:        string;
  role:      string;
  company:   string;
  year:      string;
  location:  string;
  summary:   string;
  isCurrent: boolean;
}

export const experience: ExperienceItem[] = [
  {
    id:        'synaaptiz',
    role:      'Founder',
    company:   'Synaaptiz.ai',
    year:      '2026 — Present',
    location:  'New Delhi, India',
    summary:   'Building AI automation workflows, lead-qualification pipelines, voice agents, and web products with MERN, Python, LLMs, Make.com, n8n, Twilio, and UChat.',
    isCurrent: true,
  },
  {
    id:        'insphere',
    role:      'Web Development Intern',
    company:   'Insphere Solutions Pvt. Ltd.',
    year:      'Feb 2025 — Aug 2025',
    location:  'New Delhi, India',
    summary:   'Developed responsive, mobile-first interfaces and production web features using HTML, CSS, JavaScript, React, and Node.js.',
    isCurrent: false,
  },
  {
    id:        'younity',
    role:      'Business Development Specialist Intern',
    company:   'Younity.in',
    year:      'May 2024 — Aug 2024',
    location:  'Remote',
    summary:   'Managed a HubSpot CRM of 200+ contacts, collaborated on pitch decks and onboarding, and generated ₹16,800 in revenue.',
    isCurrent: false,
  },
  {
    id:        'grow-partner',
    role:      'Video Editor (Freelance)',
    company:   'GROW PARTNER',
    year:      'Feb 2024 — Jun 2024',
    location:  'Remote',
    summary:   'Produced high-retention digital video content using Adobe Premiere Pro and After Effects.',
    isCurrent: false,
  },
];
