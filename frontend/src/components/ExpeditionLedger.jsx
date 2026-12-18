import { Award, BookOpen, KeyRound, Orbit, Sparkles } from "lucide-react";
import { formatNumber } from "../utils/format.js";

export function ExpeditionLedger({ stats, player }) {
  const measures = [
    { label: "Planets Cleared", value: `${stats.islandsExplored} / ${stats.islandCount}`, Icon: Orbit },
    { label: "Missions Solved", value: formatNumber(stats.missionsCompleted), Icon: BookOpen },
    { label: "Puzzles Solved", value: formatNumber(stats.puzzlesSolved), Icon: KeyRound },
    { label: "Total XP", value: formatNumber(player.xp), Icon: Sparkles },
    { label: "Badges Earned", value: formatNumber(stats.achievementsUnlocked), Icon: Award },
  ];

  return (
    <section className="hud-panel overflow-hidden" aria-labelledby="ec-ledger-title">
      <h2 id="ec-ledger-title" className="sr-only">
        Explorer Stats Summary
      </h2>
      <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-starlight/10">
        {measures.map(({ label, value, Icon }) => (
          <div key={label} className="p-4 sm:p-5 flex items-center gap-3.5">
            <span className="w-10 h-10 rounded-lg bg-void/70 border border-starlight/10 flex items-center justify-center text-ion shrink-0">
              <Icon size={18} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-mist truncate">{label}</dt>
              <dd className="font-mono text-lg sm:text-xl font-semibold text-starlight mt-0.5">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
