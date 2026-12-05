'use client';

import { motion } from 'framer-motion';
import { BentoCard } from '@/components/ui/BentoCard';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { stack } from '@/data/stack';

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
 * StackSection — "A Small Vocabulary"
 *
 * 3-column bento grid, one card per category.
 * Each category card has a colored bottom-border accent:
 *   MERN  → cyan
 *   AI    → purple
 *   Auto  → green
 */
export function StackSection() {
  return (
    <section
      id="stack"
      className="px-6 py-20"
      style={{ maxWidth: 'var(--grid-max-w)', margin: '0 auto' }}
      aria-labelledby="stack-heading"
    >
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        custom={0}
      >
        <SectionLabel
          index="03"
          label={<>A Small <em>Vocabulary</em></>}
        />
      </motion.div>

      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-[var(--grid-gap)]"
      >
        {stack.map((category, catIndex) => (
          <motion.div
            key={category.id}
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            custom={catIndex + 1}
          >
            <BentoCard className="h-full">
              {/* Category Header with accent bottom border */}
              <div
                className="pb-4 mb-5"
                style={{
                  borderBottom: `2px solid ${category.accentColor}`,
                }}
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
                  {category.label}
                </p>
              </div>

              {/* Tech Items */}
              <ul className="flex flex-col gap-3" role="list">
                {category.items.map((item, itemIndex) => (
                  <motion.li
                    key={item.name}
                    variants={fadeUpVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={catIndex * 0.3 + itemIndex * 0.08}
                    className="flex items-center gap-3"
                  >
                    <span
                      className="flex items-center justify-center w-7 h-7 rounded-md text-sm flex-shrink-0"
                      style={{
                        background:  'var(--color-bg-elevated)',
                        border:      '1px solid var(--color-border-default)',
                      }}
                      aria-hidden="true"
                    >
                      {item.emoji}
                    </span>
                    <span
                      style={{
                        fontSize: 'var(--text-sm)',
                        color:    'var(--color-text-secondary)',
                      }}
                    >
                      {item.name}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </BentoCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
