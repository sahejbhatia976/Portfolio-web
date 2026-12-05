import Link from 'next/link';
import { cn } from '@/lib/utils';

interface GlowButtonProps {
  label:      string;
  href:       string;
  variant?:   'primary' | 'ghost';
  icon?:      React.ReactNode;
  external?:  boolean;
  className?: string;
}

/**
 * GlowButton — CTA button with inner radial shimmer on hover.
 * Two variants: 'primary' (elevated background) and 'ghost' (transparent).
 * Per Section 3.4.
 */
export function GlowButton({
  label,
  href,
  variant = 'primary',
  icon,
  external = false,
  className,
}: GlowButtonProps) {
  const classes = cn('glow-button', variant === 'ghost' && 'ghost', className);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {icon}
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {icon}
      {label}
    </Link>
  );
}
