/** A long braided Butterzopf on a cream board. */
export function ZopfIllustration({ className = "" }: { className?: string }) {
  const lobes = [112, 156, 200, 244, 288, 332, 376, 420, 464];
  return (
    <svg
      viewBox="0 0 600 240"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Illustration of a long braided Butterzopf on a cream board"
      className={`overflow-visible ${className}`}
    >
      {/* The ground line runs past the viewBox so it reaches both edges of any frame. */}
      <rect x="-2000" y="206" width="4600" height="6" fill="#f6ecd6" />
      <rect x="56" y="176" width="488" height="18" rx="7" fill="#f6ecd6" />
      <polygon points="80,194 170,194 80,212" fill="#141414" />
      <ellipse cx="76" cy="148" rx="24" ry="17" fill="#c9741c" transform="rotate(25 76 148)" />
      {lobes.map((cx, i) => (
        <ellipse
          key={cx}
          cx={cx}
          cy="142"
          rx="38"
          ry="27"
          fill={i % 2 === 0 ? "#e3962b" : "#c9741c"}
          transform={`rotate(${i % 2 === 0 ? -25 : 25} ${cx} 142)`}
        />
      ))}
      <ellipse cx="502" cy="148" rx="24" ry="17" fill="#c9741c" transform="rotate(-25 502 148)" />
      <g fill="none" stroke="#f6ecd6" strokeWidth="3" strokeLinecap="round">
        <path d="M100 130 q9 -9 18 0" />
        <path d="M188 130 q9 -9 18 0" />
        <path d="M276 130 q9 -9 18 0" />
        <path d="M364 130 q9 -9 18 0" />
        <path d="M452 130 q9 -9 18 0" />
        <path d="M148 154 q6 6 12 0" />
        <path d="M324 154 q6 6 12 0" />
      </g>
    </svg>
  );
}
