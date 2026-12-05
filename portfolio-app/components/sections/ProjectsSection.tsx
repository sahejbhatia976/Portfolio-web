'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BentoCard } from '@/components/ui/BentoCard';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { TechTag } from '@/components/ui/TechTag';
import { ProjectCursorPreview, PreviewVisual } from '@/components/ui/ProjectCursorPreview';
import { projects, type Project } from '@/data/projects';

const fadeUpVariant = {
  hidden:  { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity:    1,
    y:          0,
    transition: {
      delay:    i * 0.1,
      duration: 0.5,
      ease:     [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

const colSpanClass: Record<'7' | '5' | '12', string> = {
  '7':  'col-span-12 md:col-span-7',
  '5':  'col-span-12 md:col-span-5',
  '12': 'col-span-12',
};

/**
 * ProjectsSection — "The Signature Moment"
 *
 * Features:
 * - Asymmetric 12-column CSS grid bento layout
 * - Cursor-following preview popover on desktop hover
 * - Direct external linking when `project.href` is set, plus click-to-inspect preview modal
 */
export function ProjectsSection() {
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="px-6 py-20"
      style={{ maxWidth: 'var(--grid-max-w)', margin: '0 auto' }}
      aria-labelledby="projects-heading"
    >
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        custom={0}
      >
        <SectionLabel index="01" label="Projects" />
      </motion.div>

      <h2 id="projects-heading" className="sr-only">Selected Projects</h2>

      {/* ── Asymmetric Bento Grid ── */}
      <div
        className="grid gap-[var(--grid-gap)]"
        style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}
      >
        {projects.map((project, idx) => {
          const isLarge = project.size === '7' || project.size === '12';
          const num = String(idx + 1).padStart(2, '0');

          return (
            <motion.div
              key={project.id}
              className={colSpanClass[project.size]}
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              custom={idx + 1}
              onMouseEnter={(e) => {
                setCursor({ x: e.clientX, y: e.clientY });
                setHoveredProject(project);
              }}
              onMouseMove={(e) => {
                setCursor({ x: e.clientX, y: e.clientY });
              }}
              onMouseLeave={() => {
                setHoveredProject((prev) => (prev?.id === project.id ? null : prev));
              }}
            >
              <BentoCard
                href={project.href}
                className="h-full flex flex-col justify-between cursor-pointer"
                style={{
                  padding: isLarge ? 'var(--card-padding-lg)' : 'var(--card-padding)',
                  background: project.accentColor
                    ? `linear-gradient(135deg, var(--color-bg-surface) 0%, ${project.accentColor} 100%)`
                    : 'var(--color-bg-surface)',
                }}
              >
                <div
                  onClick={!project.href ? () => setActiveProject(project) : undefined}
                  role={!project.href ? 'button' : undefined}
                  tabIndex={!project.href ? 0 : undefined}
                  onKeyDown={
                    !project.href
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveProject(project);
                          }
                        }
                      : undefined
                  }
                  className="flex flex-col justify-between h-full"
                >
                  <div>
                    {/* Top bar */}
                    <div className="flex justify-between items-center mb-5">
                      <span
                        className="text-xs border rounded px-2 py-0.5 inline-flex items-center gap-1.5"
                        style={{
                          fontFamily:  'var(--font-mono)',
                          borderColor: 'var(--color-border-default)',
                          color:       'var(--color-text-muted)',
                        }}
                      >
                        <span>{num}</span>
                        <span aria-hidden="true">{project.href ? '↗' : '·'}</span>
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize:   '0.7rem',
                          color:      'var(--color-text-muted)',
                        }}
                      >
                        {project.year}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      className="mb-2"
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize:   isLarge ? 'var(--text-h2)' : 'var(--text-h3)',
                        fontWeight: 600,
                        color:      'var(--color-text-primary)',
                        lineHeight: 1.2,
                      }}
                    >
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p
                      className="mb-4"
                      style={{
                        fontSize:   isLarge ? 'var(--text-body)' : 'var(--text-sm)',
                        color:      'var(--color-text-secondary)',
                        lineHeight: 1.6,
                      }}
                    >
                      {project.description}
                    </p>

                    {/* Pull-quote if present */}
                    {project.pullQuote && (
                      <p
                        className="mb-4"
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontStyle:  'italic',
                          fontSize:   'var(--text-sm)',
                          color:      'var(--color-text-muted)',
                        }}
                      >
                        &ldquo;{project.pullQuote}&rdquo;
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="luminous-divider mb-4" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <TechTag key={tag.label} label={tag.label} category={tag.category} />
                        ))}
                      </div>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize:   '0.65rem',
                          color:      'var(--color-text-muted)',
                        }}
                      >
                        {project.href ? 'Visit ↗' : 'Details →'}
                      </span>
                    </div>
                  </div>
                </div>
              </BentoCard>
            </motion.div>
          );
        })}
      </div>

      {/* ── Cursor-following Project Preview ── */}
      <ProjectCursorPreview
        project={hoveredProject}
        x={cursor.x}
        y={cursor.y}
        visible={hoveredProject !== null && activeProject === null}
      />

      {/* ── Inline Project Detail Modal (for cards without external href) ── */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(9, 9, 11, 0.80)', backdropFilter: 'blur(8px)' }}
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="w-full max-w-lg rounded-2xl p-6 md:p-8"
            style={{
              background: 'var(--color-bg-surface)',
              border:     '1px solid var(--color-border-hover)',
              boxShadow:  'var(--shadow-glow-hover)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <span
                style={{
                  fontFamily:    'var(--font-mono)',
                  fontSize:      '0.7rem',
                  color:         'var(--color-text-muted)',
                  letterSpacing: '0.1em',
                }}
              >
                {activeProject.year} · {activeProject.previewTagline}
              </span>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="text-xs border rounded px-2.5 py-1 cursor-pointer"
                style={{
                  fontFamily:  'var(--font-mono)',
                  borderColor: 'var(--color-border-default)',
                  color:       'var(--color-text-secondary)',
                }}
              >
                ESC
              </button>
            </div>

            <h3
              id="project-modal-title"
              className="mb-3"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize:   'var(--text-h2)',
                fontWeight: 600,
                color:      'var(--color-text-primary)',
                lineHeight: 1.2,
              }}
            >
              {activeProject.title}
            </h3>

            <p
              className="mb-5"
              style={{
                fontSize:   'var(--text-sm)',
                color:      'var(--color-text-secondary)',
                lineHeight: 1.65,
              }}
            >
              {activeProject.description}
            </p>

            <div className="luminous-divider mb-4" />

            <ul className="flex flex-col gap-2.5 mb-6" role="list">
              {activeProject.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5"
                  style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}
                >
                  <span style={{ color: 'var(--color-text-muted)' }}>—</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div
              className="mb-5 rounded-xl overflow-hidden"
              style={{
                background: 'rgba(9, 9, 11, 0.9)',
                border:     '1px solid var(--color-border-default)',
              }}
            >
              {activeProject.previewImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activeProject.previewImage}
                  alt={activeProject.title}
                  className="w-full h-44 object-cover block"
                />
              ) : (
                <PreviewVisual kind={activeProject.previewKind} />
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {activeProject.tags.map((tag) => (
                  <TechTag key={tag.label} label={tag.label} category={tag.category} />
                ))}
              </div>
              {activeProject.href ? (
                <a
                  href={activeProject.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glow-button"
                  style={{ padding: '8px 16px', fontSize: '0.8rem' }}
                >
                  Open Link ↗
                </a>
              ) : (
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize:   '0.7rem',
                    color:      'var(--color-text-muted)',
                  }}
                >
                  Link ready in data/projects.ts
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
