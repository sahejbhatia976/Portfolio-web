'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { BentoCard } from '@/components/ui/BentoCard';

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

const CONTACT_EMAIL = 'sahejbhatia748@gmail.com';

/**
 * ContactSection — "Let's build something that matters."
 * Includes Name, Email ID, and inquiry message fields alongside direct links.
 */
export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sent' | 'copied'>('idle');

  function buildMailtoHref() {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim() || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    window.location.href = buildMailtoHref();
    setStatus('sent');
  }

  async function handleCopyInquiry() {
    const text = `To: ${CONTACT_EMAIL}\nName: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      // Clipboard may be blocked in non-HTTPS contexts
    }
  }

  const inputStyle = {
    background:  'var(--color-bg-global)',
    border:      '1px solid var(--color-border-default)',
    color:       'var(--color-text-primary)',
    fontFamily:  'var(--font-body)',
    fontSize:    'var(--text-sm)',
  };

  return (
    <section
      id="contact"
      className="px-6 py-20"
      style={{ maxWidth: 'var(--grid-max-w)', margin: '0 auto' }}
      aria-labelledby="contact-heading"
    >
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        custom={0}
      >
        <BentoCard style={{ padding: 'var(--card-padding-lg)' }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

            {/* ── Left: Editorial intro & direct links ── */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full">
              <div>
                <p
                  className="mb-4"
                  style={{
                    fontFamily:    'var(--font-mono)',
                    fontSize:      '0.7rem',
                    color:         'var(--color-text-muted)',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                  }}
                >
                  [ 05 ] Get in Touch
                </p>

                <h2
                  id="contact-heading"
                  className="mb-4"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize:   'clamp(1.85rem, 3.5vw, var(--text-h1))',
                    fontWeight: 600,
                    color:      'var(--color-text-primary)',
                    lineHeight: 1.15,
                  }}
                >
                  Let&apos;s build something
                  <br />
                  that <em>matters.</em>
                </h2>

                <p
                  className="mb-8"
                  style={{
                    fontSize:   'var(--text-body)',
                    color:      'var(--color-text-secondary)',
                    maxWidth:   '400px',
                    lineHeight: 1.6,
                  }}
                >
                  Available for full-stack development, AI automation workflows,
                  and interesting product builds.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="glow-button"
                  style={{ padding: '10px 20px', fontSize: '0.85rem' }}
                >
                  {CONTACT_EMAIL}
                </a>
                <a
                  href="https://www.linkedin.com/in/sahej-bhatia-91a475291"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glow-button ghost"
                  style={{ padding: '10px 20px', fontSize: '0.85rem' }}
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>

            {/* ── Right: Name, Email ID & Message Form ── */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 flex flex-col gap-4"
              aria-label="Contact inquiry form"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    style={{
                      fontFamily:    'var(--font-mono)',
                      fontSize:      '0.7rem',
                      color:         'var(--color-text-secondary)',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                    }}
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder="Your name"
                    className="w-full rounded-lg px-3.5 py-2.5 transition-colors focus:outline-none focus:border-white/30"
                    style={inputStyle}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    style={{
                      fontFamily:    'var(--font-mono)',
                      fontSize:      '0.7rem',
                      color:         'var(--color-text-secondary)',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                    }}
                  >
                    Email ID
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-lg px-3.5 py-2.5 transition-colors focus:outline-none focus:border-white/30"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  style={{
                    fontFamily:    'var(--font-mono)',
                    fontSize:      '0.7rem',
                    color:         'var(--color-text-secondary)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  What are you contacting me for?
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Tell me about your project, role, or collaboration idea..."
                  className="w-full rounded-lg px-3.5 py-2.5 resize-y transition-colors focus:outline-none focus:border-white/30"
                  style={inputStyle}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-3">
                  <button type="submit" className="glow-button">
                    Send Message →
                  </button>
                  {(name.trim() || message.trim()) && (
                    <button
                      type="button"
                      onClick={handleCopyInquiry}
                      className="glow-button ghost"
                      style={{ padding: '11px 18px', fontSize: '0.8rem' }}
                    >
                      Copy Inquiry
                    </button>
                  )}
                </div>

                {status === 'sent' && (
                  <span
                    role="status"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize:   '0.72rem',
                      color:      'var(--color-success)',
                    }}
                  >
                    ✓ Mail draft opened
                  </span>
                )}
                {status === 'copied' && (
                  <span
                    role="status"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize:   '0.72rem',
                      color:      'var(--color-success)',
                    }}
                  >
                    ✓ Inquiry copied to clipboard
                  </span>
                )}
              </div>
            </form>

          </div>
        </BentoCard>
      </motion.div>
    </section>
  );
}
