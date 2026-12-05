import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title:       'Sahej Bhatia — Full Stack Developer & AI Automation',
  description:
    'MCA candidate building database-driven web applications, AI-enabled products, RAG assistants, and automation workflows. Founder of Synaaptiz.ai.',
  keywords: [
    'Sahej Bhatia',
    'Full Stack Developer',
    'MERN',
    'PHP',
    'MySQL',
    'AI Automation',
    'Python',
    'LLM',
    'RAG',
    'Next.js',
    'Synaaptiz',
  ],
  authors:   [{ name: 'Sahej Bhatia', url: 'https://synaaptiz.ai' }],
  openGraph: {
    title:       'Sahej Bhatia — Full Stack Developer & AI Automation',
    description: 'Portfolio of Sahej Bhatia — MERN, PHP/MySQL, Python, LLM & RAG Integrations, Founder of Synaaptiz.ai.',
    type:        'website',
  },
  twitter: {
    card:  'summary_large_image',
    title: 'Sahej Bhatia — Full Stack Developer & AI Automation',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
