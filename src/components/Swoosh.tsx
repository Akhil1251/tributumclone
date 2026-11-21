/* Large soft curved bands — the bluish "swoosh" from the brand mockups. */
export default function Swoosh({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 800 600"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute ${flip ? "-scale-x-100" : ""} ${className}`}
    >
      <defs>
        <linearGradient id="sw1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#bcd4f3" stopOpacity="0" />
          <stop offset=".55" stopColor="#9fc0ec" stopOpacity=".55" />
          <stop offset="1" stopColor="#5b8fd8" stopOpacity=".35" />
        </linearGradient>
        <linearGradient id="sw2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#ffffff" stopOpacity=".85" />
        </linearGradient>
      </defs>
      <path d="M800 40 C 560 120, 420 300, 470 600 L 800 600 Z" fill="url(#sw1)" />
      <path d="M800 160 C 640 220, 560 380, 600 600 L 800 600 Z" fill="url(#sw2)" />
    </svg>
  );
}
