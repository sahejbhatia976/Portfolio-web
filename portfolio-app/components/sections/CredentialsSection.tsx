'use client';

import { motion } from 'framer-motion';
import { BentoCard } from '@/components/ui/BentoCard';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { education, achievements } from '@/data/credentials';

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

/**
 * CredentialsSection — Education & Certifications / Achievements
 *
 * Asymmetric 12-column bento grid:
 * ┌────────────────────┬──────────────────────────────┐
 * │  Education (5/12)  │  Certifications & Awards (7) │
 * └────────────────────┴──────────────────────────────┘
 */
export function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="px-6 py-20"
      style={{ maxWidth: 'var(--grid-max-w)', margin: '0 auto' }}
      aria-labelledby="credentials-heading"
    >
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        custom={0}
      >
        <SectionLabel
          index="04"
          label={<>Education &amp; <em>Recognition</em></>}
        />
      </motion.div>

      <h2 id="credentials-heading" className="sr-only">
        Education, Certifications, and Achievements
      </h2>

      <div
        className="grid gap-[var(--grid-gap)]"
        style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}
      >
        {/* ── Education (5 cols) ── */}
        <motion.div
          className="col-span-12 lg:col-span-5"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          custom={1}
        >
          <BentoCard className="h-full" style={{ padding: 'var(--card-padding-lg)' }}>
            <div
              className="pb-4 mb-5"
              style={{ borderBottom: '1px solid var(--color-border-default)' }}
            >
              <p
                style={{
                  fontFamily:    'var(--font-mono)',
                  fontSize:      '0.65rem',
                  color:         'var(--color-text-muted)',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                }}
              >
                Academic Background
              </p>
            </div>

            <div className="flex flex-col gap-6">
              {education.map((edu, idx) => (
                <div key={edu.id}>
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize:   '1.1rem',
                        fontWeight: 600,
                        color:      'var(--color-text-primary)',
                        lineHeight: 1.3,
                      }}
                    >
                      {edu.degree}
                    </h3>
                  </div>

                  <p
                    className="mb-2"
                    style={{
                      fontSize:   'var(--text-sm)',
                      color:      'var(--color-text-secondary)',
                      lineHeight: 1.5,
                    }}
                  >
                    {edu.institution}
                  </p>

                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize:   'var(--text-xs)',
                        color:      'var(--color-text-muted)',
                      }}
                    >
                      {edu.period}
                    </span>
                    {edu.highlight && (
                      <span className="tech-tag automation">{edu.highlight}</span>
                    )}
                  </div>

                  {idx < education.length - 1 && (
                    <div className="luminous-divider mt-6" />
                  )}
                </div>
              ))}
            </div>
          </BentoCard>
        </motion.div>

        {/* ── Certifications & Achievements (7 cols) ── */}
        <motion.div
          className="col-span-12 lg:col-span-7"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          custom={2}
        >
          <BentoCard className="h-full" style={{ padding: 'var(--card-padding-lg)' }}>
            <div
              className="pb-4 mb-4 flex items-center justify-between"
              style={{ borderBottom: '1px solid var(--color-border-default)' }}
            >
              <p
                style={{
                  fontFamily:    'var(--font-mono)',
                  fontSize:      '0.65rem',
                  color:         'var(--color-text-muted)',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                }}
              >
                Certifications &amp; Achievements
              </p>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize:   '0.65rem',
                  color:      'var(--color-text-muted)',
                }}
              >
                {achievements.length} ITEMS
              </span>
            </div>

            <ul className="flex flex-col" role="list">
              {achievements.map((item, idx) => (
                <li key={item.id}>
                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div className="min-w-0">
                      <p
                        style={{
                          fontSize:   'var(--text-sm)',
                          fontWeight: 500,
                          color:      'var(--color-text-primary)',
                          lineHeight: 1.4,
                        }}
                      >
                        {item.title}
                      </p>
                      <p
                        style={{
                          fontSize: 'var(--text-xs)',
                          color:    'var(--color-text-secondary)',
                        }}
                      >
                        {item.issuer}
                        {item.year ? ` · ${item.year}` : ''}
                      </p>
                    </div>

                    <span
                      className="tech-tag self-start sm:self-center flex-shrink-0"
                      style={{ fontSize: '0.65rem', letterSpacing: '0.06em' }}
                    >
                      {item.badge}
                    </span>
                  </div>

                  {idx < achievements.length - 1 && (
                    <div className="luminous-divider" />
                  )}
                </li>
              ))}
            </ul>
          </BentoCard>
        </motion.div>
      </div>
    </section>
  );
}
