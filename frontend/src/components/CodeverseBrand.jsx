export function CodeverseIcon({ size = 20, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Back trajectory of the tilted orbital ring */}
      <g transform="rotate(-26 12 12)">
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="3.4"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="1.25"
        />
      </g>

      {/* Minimal monochrome sphere masking the rear ring */}
      <circle
        cx="12"
        cy="12"
        r="5"
        fill="rgb(var(--c-void))"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      {/* Front trajectory sweeping cleanly in front of the sphere */}
      <g transform="rotate(-26 12 12)">
        <path
          d="M 22 12 A 10 3.4 0 0 1 2 12"
          stroke="currentColor"
          strokeOpacity="0.95"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <circle cx="20.78" cy="13.63" r="1.1" fill="currentColor" />
      </g>
    </svg>
  );
}

export function CodeverseBrand({ subtitle = false }) {
  return (
    <span className="group inline-flex items-center gap-2.5 select-none">
      <span className="w-8 h-8 rounded-lg bg-starlight/[0.04] border border-starlight/15 text-starlight flex items-center justify-center transition-colors duration-200 group-hover:border-starlight/35 group-hover:bg-starlight/[0.08] motion-reduce:transition-none">
        <CodeverseIcon size={20} />
      </span>

      <span className="flex flex-col">
        <span className="font-heading text-sm sm:text-[15px] font-semibold tracking-[0.2em] text-starlight leading-none">
          CODEVERSE
        </span>
        {subtitle && (
          <span className="hidden sm:block font-mono text-[8.5px] uppercase tracking-[0.24em] text-mist/70 mt-1 leading-none">
            Universe of Coding
          </span>
        )}
      </span>
    </span>
  );
}
