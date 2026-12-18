import { Link } from "react-router-dom";
import { Award, BookOpen, ChevronDown, KeyRound, Orbit, Sparkles } from "lucide-react";
import { getPlanetDisplay } from "../data/planets.js";
import { formatNumber } from "../utils/format.js";

export function ExpeditionLedger({ stats, expeditions, player }) {
  const measures = [
    { label: "Planets Explored", value: `${stats.islandsExplored} / ${stats.islandCount}`, Icon: Orbit },
    { label: "Missions Solved", value: formatNumber(stats.missionsCompleted), Icon: BookOpen },
    { label: "Puzzles Solved", value: formatNumber(stats.puzzlesSolved), Icon: KeyRound },
    { label: "Total XP", value: formatNumber(player.xp), Icon: Sparkles },
    { label: "Badges Earned", value: formatNumber(stats.achievementsUnlocked), Icon: Award },
  ];

  return (
    <section className="hud-panel overflow-hidden" aria-labelledby="ec-ledger-title">
      <h2 id="ec-ledger-title" className="sr-only">
        Flight Telemetry Ledger
      </h2>
      <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-starlight/10">
        {measures.map(({ label, value, Icon }) => (
          <div key={label} className="p-4 sm:p-5 flex items-center gap-3">
            <span className="w-9 h-9 rounded-md bg-void/70 border border-starlight/10 flex items-center justify-center text-ion shrink-0">
              <Icon size={17} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-mist truncate">{label}</dt>
              <dd className="font-mono text-lg sm:text-xl font-semibold text-starlight mt-0.5">{value}</dd>
            </div>
          </div>
        ))}
      </dl>

      {expeditions.length > 0 && (
        <details className="border-t border-starlight/10 group" open={stats.missionsCompleted > 0}>
          <summary className="flex items-center justify-between gap-3 px-5 py-3.5 cursor-pointer hover:bg-hull-light/40 transition-colors list-none">
            <span className="inline-flex items-center gap-2 font-heading text-sm font-medium text-starlight">
              <Orbit size={16} className="text-solar-light" aria-hidden="true" />
              Planet Progress
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-xs text-mist">
              <span>View all {expeditions.length} planets</span>
              <ChevronDown size={15} className="transition-transform group-open:rotate-180" aria-hidden="true" />
            </span>
          </summary>

          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 p-5 pt-2">
            {expeditions.map((entry) => {
              const planet = getPlanetDisplay(entry.slug, entry.name);
              const pct = entry.total ? Math.round((entry.completed / entry.total) * 100) : 0;
              return (
                <li key={entry.slug} className="p-3.5 rounded-lg bg-void/65 border border-starlight/10 space-y-2">
                  <Link
                    to={`/islands/${entry.slug}`}
                    className="flex items-center gap-3 no-underline group/item"
                  >
                    <span
                      className="w-8 h-8 rounded-full shrink-0"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, ${planet.visual.palette[0]}, ${planet.visual.palette[1]})`,
                        boxShadow: `0 0 12px -3px ${planet.visual.atmosphere}`,
                      }}
                    />
                    <span className="min-w-0 flex-1">
                      <strong className="block font-heading text-sm text-starlight group-hover/item:text-solar-light truncate">
                        {planet.name}
                      </strong>
                      <small className="font-mono text-[11px] text-mist">
                        {entry.completed} / {entry.total} missions ({pct}%)
                      </small>
                    </span>
                  </Link>
                  <div className="h-1 rounded-full bg-hull overflow-hidden">
                    <div className="h-full bg-emerald" style={{ width: `${pct}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </details>
      )}

      {stats.missionsCompleted === 0 && (
        <p className="px-5 py-3 border-t border-starlight/10 font-mono text-xs text-mist">
          Your profile is ready.{" "}
          <Link to="/map" className="text-solar-light hover:underline">
            Pick a planet on the 3D Star Map
          </Link>{" "}
          to start your first coding mission.
        </p>
      )}
    </section>
  );
}
