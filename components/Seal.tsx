/** The bakery's round seal: the sun over the Sonnenberg. */
export function Seal({ className = "", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={className}>
      <circle cx="60" cy="60" r="56" fill="none" stroke={color} strokeWidth="5" />
      <circle cx="60" cy="58" r="13" fill="none" stroke={color} strokeWidth="5" />
      <path d="M24 86 L48 56 L60 70 L74 50 L96 86 Z" fill={color} />
    </svg>
  );
}
