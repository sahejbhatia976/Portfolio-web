/**
 * Footer — one-liner at the bottom of the portfolio.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t py-8 text-center"
      style={{
        borderColor: 'var(--color-border-default)',
        fontFamily:  'var(--font-mono)',
        fontSize:    '0.7rem',
        color:       'var(--color-text-muted)',
        letterSpacing: '0.08em',
      }}
    >
      © {year} Sahej Bhatia · Synaaptiz.ai · Built with Next.js
    </footer>
  );
}
