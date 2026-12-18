export default function XPBar({ xp = 0, xpToNext = 100, level = 1, compact = false, className = "" }) {
  const pct = Math.min(100, Math.round((xp / (xpToNext || 1)) * 100));

  if (compact) {
    return (
      <div
        className={`flex items-center gap-2 ${className}`}
        title={`Rank ${level} · ${xp} / ${xpToNext} XP`}
      >
        <span className="font-mono text-[11px] uppercase tracking-wider text-solar-light shrink-0">
          LVL {level}
        </span>
        <div className="w-24 h-1.5 rounded-full overflow-hidden bg-starlight/10 border border-starlight/10">
          <div
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{
              width: `${pct}%`,
              background: "linear-gradient(90deg, rgb(var(--c-solar)), rgb(var(--c-amber)))",
              boxShadow: "0 0 10px rgb(var(--c-solar) / 0.7)",
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-1.5 ${className}`} aria-label={`Level ${level}, ${xp} of ${xpToNext} XP`}>
      <div className="flex justify-between items-baseline text-xs">
        <span className="font-mono uppercase tracking-wider text-starlight/90">Pilot Rank {level}</span>
        <span className="font-mono text-mist">
          {xp} / {xpToNext} XP
        </span>
      </div>
      <div className="h-2 rounded-full overflow-hidden bg-void/80 border border-starlight/15 p-[1px]">
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${pct}%`,
            background: "linear-gradient(90deg, rgb(var(--c-ion)), rgb(var(--c-solar)), rgb(var(--c-amber)))",
            boxShadow: "0 0 12px rgb(var(--c-solar) / 0.5)",
          }}
        />
      </div>
    </div>
  );
}
