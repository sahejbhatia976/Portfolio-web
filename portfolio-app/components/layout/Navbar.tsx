'use client';

import Link from 'next/link';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Projects',    href: '#projects'    },
  { label: 'Experience',  href: '#experience'  },
  { label: 'Stack',       href: '#stack'       },
  { label: 'Recognition', href: '#credentials' },
];

/**
 * Navbar — fixed glassmorphism top bar.
 * Left: SB monogram box.
 * Center: ghost nav links.
 * Right: Contact ghost button.
 * Increases border opacity past 50px scroll threshold.
 */
export function Navbar() {
  const scrolled = useScrollProgress(50);

  return (
    <header className={cn('navbar-glass', scrolled && 'scrolled')}>
      <div
        className="mx-auto flex items-center justify-between px-6 py-4"
        style={{ maxWidth: 'var(--grid-max-w)' }}
      >
        {/* ── Monogram ── */}
        <Link
          href="/"
          className="flex items-center justify-center w-8 h-8 text-xs font-semibold border rounded-md transition-colors"
          style={{
            fontFamily:  'var(--font-mono)',
            borderColor: 'var(--color-border-default)',
            color:       'var(--color-text-primary)',
            background:  'var(--color-bg-elevated)',
          }}
          aria-label="Sahej Bhatia — Home"
        >
          SB
        </Link>

        {/* ── Nav Links ── */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm transition-colors"
              style={{
                fontFamily: 'var(--font-body)',
                color:      'var(--color-text-secondary)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text-primary)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-secondary)')}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* ── Contact CTA ── */}
        <a
          href="mailto:sahejbhatia748@gmail.com"
          className="glow-button ghost text-xs"
          style={{ padding: '7px 16px' }}
        >
          Contact ↗
        </a>
      </div>
    </header>
  );
}
