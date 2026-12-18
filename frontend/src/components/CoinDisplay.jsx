import { formatNumber } from "../utils/format.js";

export default function CoinDisplay({ coins = 0, size = 18, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-solar-light tracking-tight ${className}`}
      title={`${formatNumber(coins)} Star Credits`}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_0_6px_rgba(251,191,36,0.55)]"
      >
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" stroke="currentColor" strokeWidth="1.6" fill="rgba(245,158,11,0.16)" />
        <circle cx="12" cy="12" r="3.5" fill="currentColor" />
      </svg>
      <span className="font-semibold text-starlight">{formatNumber(coins)}</span>
    </span>
  );
}
