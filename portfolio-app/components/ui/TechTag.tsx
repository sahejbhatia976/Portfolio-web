import { cn } from '@/lib/utils';
import type { ProjectCategory } from '@/data/projects';

interface TechTagProps {
  label:     string;
  category?: ProjectCategory;
  className?: string;
}

const categoryMap: Record<ProjectCategory, string> = {
  mern:       'mern',
  python:     'python',
  ai:         'ai',
  automation: 'automation',
  default:    '',
};

/**
 * TechTag — monospace pill badge for technology labels.
 * Category prop applies the correct tinted background and border.
 */
export function TechTag({ label, category = 'default', className }: TechTagProps) {
  return (
    <span className={cn('tech-tag', categoryMap[category], className)}>
      {label}
    </span>
  );
}
