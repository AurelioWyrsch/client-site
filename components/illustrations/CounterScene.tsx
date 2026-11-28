/** Hero illustration: the bakery counter under a hanging lamp. */
export function CounterScene({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 375"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Illustration of the bakery counter: a potted plant, a braided Zopf on a wooden board and two Gipfeli on a blue plate under a hanging lamp"
      className={className}
    >
      <line x1="330" y1="0" x2="330" y2="66" stroke="#141414" strokeWidth="4" />
      <path d="M288 98 Q330 50 372 98 Z" fill="#f6ecd6" />
      <path d="M306 88 q10 -8 20 0" fill="none" stroke="#c9b99a" strokeWidth="3" strokeLinecap="round" />

      <rect x="0" y="272" width="600" height="103" fill="#e0a030" />
      <rect x="0" y="266" width="600" height="8" fill="#f6ecd6" />
      <polygon points="186,274 266,274 186,300" fill="#141414" />
      <polygon points="452,274 520,274 452,292" fill="#141414" />
      <g fill="none" stroke="#f6ecd6" strokeLinecap="round" strokeWidth="3">
        <path d="M40 322 q28 -18 56 0 t56 0" />
        <path d="M330 344 q20 -12 40 0 t40 0" />
      </g>

      <g stroke="#141414" strokeWidth="3" strokeLinecap="round">
        <line x1="87" y1="196" x2="87" y2="104" />
        <line x1="87" y1="162" x2="58" y2="124" />
        <line x1="87" y1="150" x2="118" y2="114" />
      </g>
      <ellipse cx="87" cy="92" rx="16" ry="30" fill="#154d42" />
      <ellipse cx="55" cy="114" rx="14" ry="26" fill="#154d42" transform="rotate(-35 55 114)" />
      <ellipse cx="121" cy="104" rx="14" ry="26" fill="#154d42" transform="rotate(35 121 104)" />
      <g stroke="#141414" strokeWidth="2" strokeLinecap="round">
        <line x1="87" y1="70" x2="87" y2="114" />
        <line x1="55" y1="94" x2="55" y2="134" transform="rotate(-35 55 114)" />
        <line x1="121" y1="84" x2="121" y2="124" transform="rotate(35 121 104)" />
      </g>
      <path d="M80 84 l4 8 M92 100 l-4 8 M50 112 l6 4" stroke="#f2c14e" strokeWidth="2" strokeLinecap="round" />
      <rect x="52" y="196" width="70" height="72" fill="#ff5a1f" />
      <polygon points="104,196 122,196 122,268 116,268" fill="#141414" opacity="0.85" />
      <path d="M62 236 q10 -14 20 0 t20 0" fill="none" stroke="#f6ecd6" strokeWidth="3" strokeLinecap="round" />

      <rect x="140" y="250" width="252" height="18" rx="6" fill="#a5521f" />
      <rect x="388" y="254" width="40" height="10" rx="5" fill="#a5521f" />
      <circle cx="418" cy="259" r="3" fill="#f6ecd6" />
      <ellipse cx="160" cy="232" rx="20" ry="15" fill="#c9741c" transform="rotate(25 160 232)" />
      <ellipse cx="190" cy="226" rx="34" ry="24" fill="#e3962b" transform="rotate(-25 190 226)" />
      <ellipse cx="230" cy="226" rx="34" ry="24" fill="#c9741c" transform="rotate(25 230 226)" />
      <ellipse cx="270" cy="226" rx="34" ry="24" fill="#e3962b" transform="rotate(-25 270 226)" />
      <ellipse cx="310" cy="226" rx="34" ry="24" fill="#c9741c" transform="rotate(25 310 226)" />
      <ellipse cx="350" cy="226" rx="34" ry="24" fill="#e3962b" transform="rotate(-25 350 226)" />
      <ellipse cx="378" cy="232" rx="20" ry="15" fill="#c9741c" transform="rotate(-25 378 232)" />
      <g fill="none" stroke="#f6ecd6" strokeWidth="3" strokeLinecap="round">
        <path d="M178 216 q8 -8 16 0" />
        <path d="M258 214 q8 -8 16 0" />
        <path d="M338 216 q8 -8 16 0" />
        <path d="M222 236 q6 6 12 0" />
        <path d="M302 236 q6 6 12 0" />
      </g>

      <ellipse cx="500" cy="264" rx="62" ry="9" fill="#2a3fc7" />
      <path d="M462 238 Q506 190 548 234 Q506 216 462 238 Z" fill="#c9741c" />
      <path d="M448 254 Q500 198 552 254 Q500 230 448 254 Z" fill="#e3962b" />
      <g fill="none" stroke="#f6ecd6" strokeWidth="3" strokeLinecap="round">
        <path d="M478 234 q6 6 2 14" />
        <path d="M500 226 l0 14" />
        <path d="M522 234 q-6 6 -2 14" />
      </g>
    </svg>
  );
}
