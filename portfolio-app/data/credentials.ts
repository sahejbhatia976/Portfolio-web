export interface EducationItem {
  id:          string;
  degree:      string;
  institution: string;
  period:      string;
  highlight?:  string;
}

export interface AchievementItem {
  id:       string;
  title:    string;
  issuer:   string;
  year?:    string;
  badge:    string;
}

export const education: EducationItem[] = [
  {
    id:          'mca',
    degree:      'Master of Computer Applications (MCA), Computer Science',
    institution: 'Institute of Information Technology & Management (IITM), New Delhi · GGSIPU',
    period:      'Aug 2025 — Jun 2027',
  },
  {
    id:          'bca',
    degree:      'Bachelor of Computer Applications (BCA)',
    institution: 'Sirifort Institute of Management Studies (SIMS), New Delhi · GGSIPU',
    period:      '2022 — 2025',
  },
];

export const achievements: AchievementItem[] = [
  {
    id:     'ieee-1st',
    title:  '1st Position — IEEE Re-engineering Challenge',
    issuer: 'IEEE',
    badge:  '1ST PLACE',
  },
  {
    id:     'unesco-changemaker',
    title:  'Certificate of Appreciation — Recognized as a Changemaker',
    issuer: 'Project Up Policy Research Bootcamp · in partnership with UNESCO, New Delhi',
    year:   'Jan 2021',
    badge:  'UNESCO',
  },
  {
    id:     'younity-bds',
    title:  'Certificate of Completion — Business Development Specialist',
    issuer: 'Younity.in',
    year:   '2024',
    badge:  'COMPLETION',
  },
  {
    id:     'younity-revenue',
    title:  'Certificate of Appreciation — Revenue Generation of ₹16,800',
    issuer: 'Younity.in',
    year:   '2024',
    badge:  'IMPACT',
  },
  {
    id:     'dark-coding',
    title:  'Completion — Dark Coding Challenge',
    issuer: 'Competitive Programming',
    badge:  'CHALLENGE',
  },
  {
    id:     'ducat-aiml',
    title:  '100-Hour Training — Artificial Intelligence & Machine Learning Using Python',
    issuer: 'ShapeMySkills by Ducat',
    year:   'Jun — Jul 2026',
    badge:  '100 HRS',
  },
  {
    id:     'iitm-hacking',
    title:  'Certificate of Appreciation — "Mastering Ethical Hacking" Hands-On Workshop',
    issuer: 'Dept. of Computer Science, IITM',
    year:   'Sep 2026',
    badge:  'WORKSHOP',
  },
  {
    id:     'iitm-project',
    title:  'Participant — Inter-College Project Competition',
    issuer: 'IITM, Janakpuri',
    year:   'Aug 2026',
    badge:  'COMPETITION',
  },
];
