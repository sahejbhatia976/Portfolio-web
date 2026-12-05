'use client';

import { useRef } from 'react';
import { useMouseGlow } from '@/hooks/useMouseGlow';
import { cn } from '@/lib/utils';

interface BentoCardProps {
  children:     React.ReactNode;
  className?:   string;
  /** extra inline styles (e.g. tinted background for Jarvis card) */
  style?:       React.CSSProperties;
  as?:          'div' | 'article' | 'section';
  /** makes the entire card a link */
  href?:        string;
}

/**
 * BentoCard — the foundational UI unit.
 *
 * Features:
 * - Mouse-tracking radial gradient glow via useMouseGlow hook
 * - Border opacity transition on hover (0.05 → 0.15)
 * - Scale(1.01) on hover
 * - Disabled on touch devices (no hover: none media query in CSS)
 */
export function BentoCard({
  children,
  className,
  style,
  as: Tag = 'div',
  href,
}: BentoCardProps) {
  const ref = useRef<HTMLElement>(null);
  useMouseGlow(ref as React.RefObject<HTMLElement>);

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn('bento-card block', className)}
        style={style}
      >
        {children}
      </a>
    );
  }

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      className={cn('bento-card', className)}
      style={style}
    >
      {children}
    </Tag>
  );
}
