export function Arrow({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Brand mark: a needle threading a loop. */
export function Mark() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden>
      <circle cx="16" cy="16" r="15" fill="currentColor" />
      <path d="M9 23 23 9" stroke="var(--mark-fg, #efede8)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="21.2" cy="10.8" r="1.4" stroke="var(--mark-fg, #efede8)" strokeWidth="1.2" />
      <path d="M11 13c4 0 8 2 8 6s-4 4-6 2" stroke="var(--mark-fg, #efede8)" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2 2" />
    </svg>
  );
}

export function Star() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  );
}
