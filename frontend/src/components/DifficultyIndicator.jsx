import { DIFFICULTIES, DIFFICULTY_LABELS } from "../game/constants.js";

export default function DifficultyIndicator({ difficulty = "apprentice" }) {
  const n = Math.max(1, DIFFICULTIES.indexOf(difficulty) + 1);
  const label = DIFFICULTY_LABELS[difficulty] ?? difficulty;

  return (
    <span
      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-mist"
      aria-label={`Difficulty: ${label}`}
    >
      <span className="inline-flex items-center gap-1" aria-hidden="true">
        {DIFFICULTIES.map((d, i) => (
          <span
            key={d}
            className={`w-2 h-2 rounded-xs rotate-45 border ${
              i < n ? "bg-solar border-solar-light" : "bg-transparent border-mist/40"
            }`}
          />
        ))}
      </span>
      <span className="text-starlight/80">{label}</span>
    </span>
  );
}
