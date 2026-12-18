import { CheckCircle2, Orbit } from "lucide-react";
import { Link } from "react-router-dom";
import { PLANETS } from "../data/planets.js";

export function PlanetSectorsGrid({ expeditions = [] }) {
  const bySlug = new Map(expeditions.map((entry) => [entry.slug, entry]));

  return (
    <section className="space-y-4" aria-labelledby="profile-planets-title">
      <header className="flex flex-wrap items-end justify-between gap-3 border-b border-starlight/10 pb-3">
        <div>
          <p className="telemetry-kicker text-solar-light">
            <Orbit size={14} aria-hidden="true" /> Sector Progress
          </p>
          <h2 id="profile-planets-title" className="display-title text-2xl sm:text-3xl font-bold text-starlight mt-0.5">
            All 10 Planets
          </h2>
          <p className="font-mono text-xs text-mist mt-0.5">
            Level 1 of every planet is unlocked — pick any world to continue coding.
          </p>
        </div>
        <Link to="/map" className="btn-airlock text-xs py-1.5 px-3">
          <Orbit size={14} aria-hidden="true" />
          <span>3D Star Map</span>
        </Link>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {PLANETS.map((planet) => {
          const entry = bySlug.get(planet.id);
          const completed = entry?.completed ?? 0;
          const total = entry?.total ?? planet.totalLevels ?? 5;
          const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
          const isCleared = total > 0 && completed >= total;

          return (
            <article
              key={planet.id}
              className={`hud-panel p-4 flex flex-col justify-between gap-4 transition-all hover:border-solar/45 ${
                isCleared ? "border-emerald/40" : ""
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ion">
                    {planet.sectorCode}
                  </span>
                  {isCleared ? (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald">
                      <CheckCircle2 size={12} aria-hidden="true" /> Cleared
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-void/70 border border-starlight/10 text-mist truncate max-w-[125px]">
                      {planet.topic}
                    </span>
                  )}
                </div>

                <div className="flex justify-center py-1">
                  <div
                    className="w-20 h-20 rounded-full relative flex items-center justify-center"
                    style={{
                      background: `radial-gradient(circle at 32% 30%, ${planet.visual.palette[0]}, ${planet.visual.palette[1]} 70%, #05070d 100%)`,
                      boxShadow: `0 0 24px -6px ${planet.visual.atmosphere}`,
                    }}
                  >
                    {planet.visual.hasRings && (
                      <span
                        aria-hidden="true"
                        className="absolute w-32 h-7 rounded-full border-2 pointer-events-none"
                        style={{
                          borderColor: `${planet.visual.ringColor}88`,
                          transform: "rotate(-18deg) rotateX(68deg)",
                        }}
                      />
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-heading font-semibold text-base text-starlight leading-tight">
                    {planet.name}
                  </h3>
                  <p className="text-xs text-mist mt-1 line-clamp-2">{planet.tagline}</p>
                </div>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-starlight/10">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-mist">Missions</span>
                  <span className="text-starlight">
                    {completed} / {total}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-void/80 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      isCleared ? "bg-emerald" : "bg-solar"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <Link
                  to={`/islands/${planet.id}`}
                  className={isCleared ? "btn-airlock w-full py-1.5 text-xs" : "btn-solar w-full py-1.5 text-xs"}
                >
                  {isCleared ? "Revisit Planet" : "Launch Orbit"}
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
