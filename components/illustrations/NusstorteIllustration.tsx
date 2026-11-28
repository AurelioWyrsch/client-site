/** An Engadiner Nusstorte topped with walnuts on a cream plate. */
export function NusstorteIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 240"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Illustration of an Engadiner Nusstorte topped with walnuts on a cream plate"
      className={className}
    >
      <rect x="0" y="212" width="320" height="6" fill="#f6ecd6" />
      <ellipse cx="160" cy="184" rx="112" ry="22" fill="#f6ecd6" />
      <ellipse cx="160" cy="166" rx="86" ry="30" fill="#c9741c" />
      <rect x="74" y="132" width="172" height="34" fill="#c9741c" />
      <ellipse cx="160" cy="132" rx="86" ry="30" fill="#e3962b" />
      <polygon points="222,140 246,132 246,166 232,174" fill="#141414" opacity="0.85" />
      <g fill="#7a3d16">
        <ellipse cx="124" cy="126" rx="12" ry="7" />
        <ellipse cx="160" cy="116" rx="12" ry="7" />
        <ellipse cx="196" cy="126" rx="12" ry="7" />
        <ellipse cx="160" cy="142" rx="12" ry="7" />
      </g>
      <g fill="none" stroke="#f6ecd6" strokeWidth="3" strokeLinecap="round">
        <path d="M96 140 q10 -8 20 0" />
        <path d="M200 144 q10 -8 20 0" />
        <path d="M110 160 q24 10 48 0" />
      </g>
    </svg>
  );
}
