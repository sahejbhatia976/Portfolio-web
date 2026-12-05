import { cn } from '@/lib/utils';

interface SectionLabelProps {
  index:      string;             // e.g. "01"
  label:      React.ReactNode;    // e.g. "Selected Projects" or <>A Small <em>Vocabulary</em></>
  className?: string;
}

/**
 * SectionLabel — renders the "[ 01 ] Selected Projects" monospace
 * section identifier with a trailing rule per Section 3.3.
 */
export function SectionLabel({ index, label, className }: SectionLabelProps) {
  return (
    <p className={cn('section-label mb-6', className)}>
      <span className="text-[var(--color-text-muted)]">[ {index} ]</span>
      <span>{label}</span>
    </p>
  );
}
