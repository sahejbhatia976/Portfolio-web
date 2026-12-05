'use client';

import { motion } from 'framer-motion';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { GlowButton } from '@/components/ui/GlowButton';
import { DotPortrait } from '@/components/ui/DotPortrait';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

const techPills = ['React', 'Node.js', 'PHP / MySQL', 'Python', 'RAG & LLMs', 'FFmpeg'];

/**
 * HeroSection — full-viewport-height opening section.
 *
 * Layout (two-column on md+):
 *  LEFT  → status badge · headline · sub-headline · summary · CTAs · tech pills
 *  RIGHT → DotPortrait medallion (dot-matrix avatar)
 */
export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex items-center min-h-dvh pt-24 pb-16 px-6"
      style={{ maxWidth: 'var(--grid-max-w)', margin: '0 auto' }}
      aria-labelledby="hero-heading"
    >
      {/* ── Two-column grid ── */}
      <div className="w-full grid grid-cols-1 md:grid-cols-[1fr_auto] gap-12 md:gap-8 items-center">

        {/* ─── LEFT: Text content ─────────────────────────────────────────── */}
        <div className="flex flex-col">

          {/* Status Badge */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            custom={0}
            className="mb-8 flex items-center gap-4 flex-wrap"
          >
            <StatusBadge />
            <span
              className="text-xs"
              style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)' }}
            >
              · MCA Candidate · New Delhi
            </span>
          </motion.div>

          {/* Display Headline */}
          <motion.h1
            id="hero-heading"
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            custom={1}
            className="leading-[1.05] mb-6 select-none"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3rem, 8vw, var(--text-display))',
              fontWeight: 700,
              color: 'var(--color-text-primary)',
            }}
          >
            Sahej{' '}
            <span style={{ fontStyle: 'italic' }}>Bhatia.</span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mb-4 max-w-2xl"
            style={{
              fontSize: 'var(--text-body-lg)',
              color: 'var(--color-text-secondary)',
              lineHeight: 1.5,
            }}
          >
            Full Stack Developer (MERN, PHP/MySQL) &nbsp;|&nbsp; AI Automation &nbsp;|&nbsp; Python &amp; LLM Integrations
          </motion.p>

          {/* Summary */}
          <motion.p
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mb-10 max-w-xl"
            style={{
              fontSize: 'var(--text-body)',
              color: 'var(--color-text-muted)',
              lineHeight: 1.65,
            }}
          >
            MCA candidate building database-driven web applications, AI-enabled products,
            RAG assistants, and automation workflows. Founder of{' '}
            <a
              href="https://synaaptiz.ai"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--color-text-secondary)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
            >
              Synaaptiz.ai
            </a>
            .
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            custom={4}
            className="flex flex-wrap gap-3 mb-16"
          >
            <GlowButton label="View Projects ↓" href="#projects" />
            <GlowButton
              label="Contact Me ↗"
              href="mailto:sahejbhatia748@gmail.com"
              variant="ghost"
              external
            />
          </motion.div>

          {/* Divider + Tech pills */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            custom={5}
          >
            <div className="luminous-divider mb-5" />
            <div className="flex flex-wrap gap-3 items-center">
              {techPills.map((tech, i) => (
                <span key={tech} className="flex items-center gap-3">
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    {tech}
                  </span>
                  {i < techPills.length - 1 && (
                    <span style={{ color: 'var(--color-border-hover)' }}>·</span>
                  )}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ─── RIGHT: Dot-matrix portrait ─────────────────────────────────── */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          animate="visible"
          custom={2}
          className="flex flex-col items-center justify-center gap-4 shrink-0"
        >
          {/* Medallion meta — top */}
          <div
            className="w-full flex justify-between items-center px-1"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.6rem',
              letterSpacing: '0.12em',
              color: 'rgba(255,255,255,0.35)',
              textTransform: 'uppercase',
            }}
          >
            <span>Signature</span>
            <span>01 / 01</span>
          </div>

          {/* The dot-matrix portrait canvas */}
          <div
            style={{
              borderRadius: '50%',
              overflow: 'hidden',
              boxShadow: '0 0 60px rgba(255,255,255,0.04), 0 0 120px rgba(255,255,255,0.02)',
            }}
          >
            <DotPortrait
              src="/avatar.jpg"
              size={460}
              pitch={4}
              dotRadius={1.45}
              speed={1}
            />
          </div>

          {/* Medallion meta — bottom */}
          <div
            className="w-full flex justify-between items-center px-1"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.6rem',
              letterSpacing: '0.1em',
              color: 'rgba(255,255,255,0.35)',
              textTransform: 'uppercase',
            }}
          >
            <span
              style={{
                fontStyle: 'italic',
                fontFamily: 'var(--font-display)',
                fontSize: '0.75rem',
                fontWeight: 400,
                letterSpacing: '0.01em',
                textTransform: 'none',
                color: 'rgba(255,255,255,0.45)',
              }}
            >
              Dot portrait
            </span>
            <span>Vellum · 4px Pitch</span>
          </div>
        </motion.div>

      </div>

      {/* ── Scroll Indicator ── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce-slow"
        variants={fadeUpVariant}
        initial="hidden"
        animate="visible"
        custom={6}
        aria-hidden="true"
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            color: 'var(--color-text-muted)',
            letterSpacing: '0.1em',
          }}
        >
          ↓ scroll
        </span>
      </motion.div>
    </section>
  );
}
