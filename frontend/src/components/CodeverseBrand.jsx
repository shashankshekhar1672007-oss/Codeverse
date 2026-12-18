export function CodeverseIcon({ size = 20, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Glowing planet core */}
      <circle cx="14" cy="14" r="6.2" fill="url(#cv-planet)" stroke="rgba(251,191,36,0.9)" strokeWidth="1.2" />
      {/* Tilted orbital ring */}
      <ellipse
        cx="14"
        cy="14"
        rx="12"
        ry="4.2"
        transform="rotate(-24 14 14)"
        stroke="url(#cv-ring)"
        strokeWidth="1.5"
      />
      {/* Orbiting star node */}
      <circle cx="23.5" cy="9.5" r="1.6" fill="#38bdf8" />
      <defs>
        <linearGradient id="cv-planet" x1="8" y1="8" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fbbf24" />
          <stop offset="1" stopColor="#0ea5e9" />
        </linearGradient>
        <linearGradient id="cv-ring" x1="2" y1="14" x2="26" y2="14" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38bdf8" />
          <stop offset="0.5" stopColor="#fbbf24" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CodeverseBrand({ subtitle = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="w-9 h-9 rounded-lg bg-hull/90 border border-solar/45 flex items-center justify-center shadow-[0_0_18px_rgba(245,158,11,0.25)]">
        <CodeverseIcon size={22} />
      </span>
      <span className="flex flex-col">
        <span className="display-title text-lg sm:text-xl font-bold tracking-[0.22em] text-starlight leading-none">
          CODEVERSE
        </span>
        {subtitle && (
          <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-mist mt-0.5 hidden sm:block">
            Universe of Coding
          </span>
        )}
      </span>
    </span>
  );
}
