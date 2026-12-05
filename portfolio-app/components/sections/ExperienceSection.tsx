'use client';

import { motion } from 'framer-motion';
import { BentoCard } from '@/components/ui/BentoCard';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { experience } from '@/data/experience';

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
 * ExperienceSection — "Dense Work, Quietly Framed"
 *
 * A single wide BentoCard containing a vertical list with
 * ruled dividers. The active Founder role has special treatment.
 */
export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="px-6 py-20"
      style={{ maxWidth: 'var(--grid-max-w)', margin: '0 auto' }}
      aria-labelledby="experience-heading"
    >
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        custom={0}
      >
        <SectionLabel index="02" label="Experience" />
      </motion.div>

      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        custom={1}
      >
        <BentoCard style={{ padding: 'var(--card-padding-lg)' }}>
          <h2 id="experience-heading" className="sr-only">Experience</h2>

          <div className="flex flex-col">
            {experience.map((item, index) => (
              <div key={item.id}>
                {/* ── Experience Row ── */}
                <div
                  className="exp-row"
                  style={
                    item.isCurrent
                      ? {
                          background:    'rgba(34, 197, 94, 0.04)',
                          paddingLeft:   'var(--space-4)',
                          paddingRight:  'var(--space-4)',
                          marginLeft:    'calc(-1 * var(--space-4))',
                          marginRight:   'calc(-1 * var(--space-4))',
                          border:        '1px solid rgba(34, 197, 94, 0.12)',
                          borderRadius:  '10px',
                        }
                      : undefined
                  }
                >
                  {/* Left: role + company + summary */}
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <h3
                        style={{
                          fontSize:   '1.05rem',
                          fontWeight: 500,
                          color:      'var(--color-text-primary)',
                          lineHeight: 1.3,
                        }}
                      >
                        {item.role}
                      </h3>
                      <span
                        style={{
                          fontSize: 'var(--text-sm)',
                          color:    'var(--color-text-secondary)',
                        }}
                      >
                        · {item.company}
                      </span>
                    </div>

                    <p
                      className="mt-1.5 max-w-3xl"
                      style={{
                        fontSize:   'var(--text-xs)',
                        color:      'var(--color-text-muted)',
                        lineHeight: 1.55,
                      }}
                    >
                      {item.summary}
                    </p>
                  </div>

                  {/* Right: year + location + active badge */}
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize:   'var(--text-xs)',
                        color:      'var(--color-text-secondary)',
                      }}
                    >
                      {item.year}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize:   '0.65rem',
                        color:      'var(--color-text-muted)',
                      }}
                    >
                      {item.location}
                    </span>
                    {item.isCurrent && (
                      <span
                        className="inline-flex items-center gap-1 mt-0.5"
                        style={{
                          fontFamily:    'var(--font-mono)',
                          fontSize:      '0.6rem',
                          color:         'var(--color-success)',
                          letterSpacing: '0.08em',
                        }}
                      >
                        ⬡ ACTIVE
                      </span>
                    )}
                  </div>
                </div>

                {/* Divider (skip after last item) */}
                {index < experience.length - 1 && (
                  <div className="luminous-divider" />
                )}
              </div>
            ))}
          </div>
        </BentoCard>
      </motion.div>
    </section>
  );
}
