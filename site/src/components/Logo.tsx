/** A torch that shines on a package. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-beam" x1="10" y1="22" x2="29" y2="3" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffd43b" />
          <stop offset="1" stopColor="#ffd43b" stopOpacity=".12" />
        </linearGradient>
      </defs>
      <path d="M11.5 14.5 21 1.5 30.5 11 17.5 20.5Z" fill="url(#logo-beam)" />
      <path d="m9.8 12.8 9.4 9.4-2.7 1.5-7.3 7.3a2.2 2.2 0 0 1-3.1 0L1 25.9a2.2 2.2 0 0 1 0-3.1l7.3-7.3Z" fill="#ffd43b" />
      <path d="m7.9 21.2 2.9 2.9" stroke="#14110a" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
