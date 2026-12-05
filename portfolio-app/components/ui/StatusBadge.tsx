/**
 * StatusBadge — "● AVAILABLE FOR WORK" pill with pulsing green dot.
 * Per Section 4.3.
 */
export function StatusBadge() {
  return (
    <div className="status-badge">
      <span className="status-dot animate-pulse-dot" aria-hidden="true" />
      AVAILABLE FOR WORK
    </div>
  );
}
