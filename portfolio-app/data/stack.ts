export interface StackItem {
  name:  string;
  emoji: string;
}

export interface StackCategory {
  id:          string;
  label:       string;
  accentColor: string;
  items:       StackItem[];
}

export const stack: StackCategory[] = [
  {
    id:          'web',
    label:       'Web & Databases',
    accentColor: 'rgba(97, 218, 251, 0.45)',
    items: [
      { name: 'React / Next.js & TypeScript', emoji: '⚛️' },
      { name: 'Node.js & Express.js',         emoji: '🟢' },
      { name: 'PHP 8.x & REST APIs',          emoji: '🐘' },
      { name: 'MySQL & MongoDB',              emoji: '🗄️' },
      { name: 'Google OAuth 2.0 & RBAC',      emoji: '🔐' },
    ],
  },
  {
    id:          'ai',
    label:       'Data, ML & LLMs',
    accentColor: 'rgba(168, 85, 247, 0.45)',
    items: [
      { name: 'Python & Pandas',              emoji: '🐍' },
      { name: 'OpenRouter & Local Ollama',    emoji: '🧠' },
      { name: 'RAG & AI Agents',              emoji: '✨' },
      { name: 'Scikit-learn & AutoML',        emoji: '🤖' },
      { name: 'Streamlit & Visualization',    emoji: '📊' },
    ],
  },
  {
    id:          'automation',
    label:       'Automation & Media',
    accentColor: 'rgba(34, 197, 94, 0.45)',
    items: [
      { name: 'n8n & Make.com',               emoji: '🔄' },
      { name: 'Twilio & UChat',               emoji: '📡' },
      { name: 'FFmpeg / FFprobe & Remotion',  emoji: '🎬' },
      { name: 'Premiere Pro & After Effects', emoji: '🎞️' },
      { name: 'Razorpay & Figma',             emoji: '⚡' },
    ],
  },
];
