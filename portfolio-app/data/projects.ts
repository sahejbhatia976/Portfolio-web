export type ProjectCategory = 'mern' | 'python' | 'ai' | 'automation' | 'default';

export type ProjectPreviewKind = 'fleet' | 'video' | 'automl' | 'gesture' | 'forge';

export interface TechTag {
  label:    string;
  category: ProjectCategory;
}

export interface Project {
  id:             string;
  title:          string;
  description:    string;
  year:           string;
  tags:           TechTag[];
  size:           '7' | '5' | '12';
  /** Set a live demo or GitHub repo URL here to enable direct linking on click. */
  href?:          string;
  /** Optional screenshot path under /public (e.g. "/projects/promptcut.png"). */
  previewImage?:  string;
  previewKind:    ProjectPreviewKind;
  previewTagline: string;
  highlights:     string[];
  pullQuote?:     string;
  accentColor?:   string;
}

export const projects: Project[] = [
  {
    id:             'car-rental',
    title:          'Enterprise Car Rental & Fleet Platform',
    description:    'Multi-role web platform with relational MySQL booking and payment workflows, Google OAuth 2.0 SSO, Razorpay HMAC-SHA256 verification, admin KPIs, and an in-app RAG assistant.',
    year:           '2025',
    size:           '7',
    previewKind:    'fleet',
    previewTagline: 'RBAC · OAuth 2.0 · Razorpay · OpenRouter RAG',
    highlights: [
      'Role-based access across renters, fleet ops, memberships, and admin KPI dashboards',
      'Relational MySQL booking/cancellation workflows with CSV exports & HMAC-SHA256 payment checks',
      'Context-aware RAG assistant & multi-factor recommendation engine in-app',
    ],
    tags: [
      { label: 'PHP 8.x',        category: 'mern'       },
      { label: 'MySQL',          category: 'mern'       },
      { label: 'Google OAuth',   category: 'default'    },
      { label: 'Razorpay',       category: 'automation' },
      { label: 'OpenRouter RAG', category: 'ai'         },
    ],
  },
  {
    id:             'promptcut',
    title:          'PromptCut Studio Pro',
    description:    'Desktop multi-track video editor with an AI agent converting natural language into validated EditPlans, backed by FFmpeg scene detection, waveforms, and Remotion rendering.',
    year:           '2025',
    size:           '5',
    previewKind:    'video',
    previewTagline: 'Multi-track Timeline · Natural-Language EditPlans',
    highlights: [
      'AI agent converts natural-language prompts into validated, structured EditPlans',
      'FFmpeg/FFprobe scene detection, filmstrips, waveform analysis, and asset caching',
      'Remotion-based rendering pipeline with secure Electron IPC',
    ],
    tags: [
      { label: 'Electron',   category: 'mern'    },
      { label: 'React',      category: 'mern'    },
      { label: 'TypeScript', category: 'mern'    },
      { label: 'FFmpeg',     category: 'default' },
      { label: 'Remotion',   category: 'ai'      },
    ],
  },
  {
    id:             'forge-chatbot',
    title:          'FORGE — AI Fitness Coach',
    description:    'Stateful, gamified fitness coaching platform with a 6-step onboarding flow, 8-module knowledge base, physique analyzer, comparison tables, quizzes, and XP progression.',
    year:           '2026',
    size:           '7',
    href:           'https://github.com/sahejbhatia976/FORGE-CHATBOT',
    previewKind:    'forge',
    previewTagline: 'FastAPI · Pydantic v2 · Streamlit · State Machine',
    highlights: [
      'Stateful SynaaptizCoach engine managing 6-step goal, diet, and physique onboarding',
      'FastAPI REST endpoints (/api/health, /api/chat, /api/session) with Pydantic v2 validation',
      'Dark-themed Streamlit chat UI with live XP progress bar, quizzes, and comparison tables',
    ],
    tags: [
      { label: 'Python',    category: 'python' },
      { label: 'FastAPI',   category: 'python' },
      { label: 'Streamlit', category: 'python' },
      { label: 'Pydantic',  category: 'ai'     },
    ],
  },
  {
    id:             'ml-insight',
    title:          'ML Insight Hub',
    description:    'Streamlit Auto-EDA & AutoML platform with CSV upload, interactive visualizations, multi-model leaderboard, and dedicated HR Attrition & Banking Loan dashboards.',
    year:           '2025',
    size:           '5',
    previewKind:    'automl',
    previewTagline: 'Auto-EDA · Multi-Model Leaderboard',
    highlights: [
      'Instant automated EDA, distribution plots, and CSV ingestion',
      'Multi-model classification & regression training with comparison leaderboard',
      'Dedicated HR Attrition and Banking Loan analytics dashboards',
    ],
    tags: [
      { label: 'Python',       category: 'python' },
      { label: 'Pandas',       category: 'python' },
      { label: 'Scikit-learn', category: 'ai'     },
      { label: 'Streamlit',    category: 'python' },
    ],
  },
  {
    id:             'jarvis',
    title:          'Jarvis',
    description:    'Real-time hand gesture control system for desktop navigation and system automation.',
    year:           '2024',
    size:           '12',
    previewKind:    'gesture',
    previewTagline: 'Computer Vision · Landmark Tracking',
    highlights: [
      'Real-time 21-point hand landmark tracking via MediaPipe & OpenCV',
      'Touchless cursor, scroll, and shortcut triggers mapped to gesture states',
    ],
    pullQuote:      'Control the machine with your hands.',
    accentColor:    '#101712',
    tags: [
      { label: 'Python',    category: 'python' },
      { label: 'OpenCV',    category: 'ai'     },
      { label: 'MediaPipe', category: 'ai'     },
    ],
  },
];
