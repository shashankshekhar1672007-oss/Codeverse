import { Star } from "lucide-react";

export function StarRating({ stars = 0, max = 3, size = 13, className = "" }) {
  const count = Math.max(0, Math.min(max, Number(stars) || 0));
  return (
    <span
      className={`inline-flex items-center gap-0.5 ${className}`}
      aria-label={`${count} of ${max} stars`}
      title={`${count} / ${max} Stars`}
    >
      {Array.from({ length: max }, (_, idx) => {
        const active = idx < count;
        return (
          <Star
            key={idx}
            size={size}
            aria-hidden="true"
            className={
              active
                ? "text-solar-light fill-solar-light drop-shadow-[0_0_6px_rgba(251,191,36,0.55)]"
                : "text-mist/30"
            }
          />
        );
      })}
    </span>
  );
}
