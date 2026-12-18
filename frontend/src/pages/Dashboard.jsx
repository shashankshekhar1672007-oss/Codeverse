import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Orbit } from "lucide-react";
import { useAuth } from "../hooks/useAuth.js";
import { PLANETS } from "../data/planets.js";
import { useProgression, getIslandProgress } from "../game/progression.js";
import PlayerProfileSummary from "../components/PlayerProfileSummary.jsx";
import { EarnedBadges } from "../components/EarnedBadges.jsx";
import { Planet3D } from "../components/Planet3D.jsx";

export default function Dashboard() {
  const { user } = useAuth();
  const overall = useProgression();

  return (
    <div className="space-y-8">
      {user && <PlayerProfileSummary player={user} />}

      {/* Hero Callout to 3D Star Atlas */}
      <section className="hud-panel hud-reticles overflow-hidden p-6 sm:p-8 relative">
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            background:
              "radial-gradient(circle at 85% 45%, rgb(var(--c-ion) / 0.25), transparent 55%), radial-gradient(circle at 15% 80%, rgb(var(--c-solar) / 0.16), transparent 50%)",
          }}
        />
        <div className="relative z-10 grid lg:grid-cols-[minmax(0,1.4fr)_auto] gap-8 items-center">
          <div className="space-y-4 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] px-2.5 py-1 rounded bg-solar/15 border border-solar/40 text-solar-light">
                Dashboard
              </span>
              <span className="font-mono text-xs text-mist">
                10 Planets · {overall.completedCases}/{overall.totalCases} Missions Completed ({overall.percentage}%)
              </span>
            </div>
            <h1 className="display-title text-4xl sm:text-5xl font-bold text-starlight">
              Explore the 3D Star Map
            </h1>
            <p className="text-sm sm:text-base text-mist leading-relaxed">
              Travel across 10 DSA worlds—from Arrays on Indexia Prime to Dynamic Programming on Chrono-Rift X. Your progress updates live as you solve missions.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link to="/map" className="btn-solar">
                <Orbit size={17} aria-hidden="true" />
                <span>Open 3D Star Map</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/puzzles" className="btn-airlock">
                <span>Open Puzzles</span>
              </Link>
            </div>
          </div>

          <div className="hidden sm:flex w-72 h-52 justify-center">
            <Planet3D planet={PLANETS[0]} fill interactive={false} />
          </div>
        </div>
      </section>

      {/* 10 Planetary Sectors Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-starlight/10 pb-3">
          <div>
            <h2 className="display-title text-2xl sm:text-3xl font-bold text-starlight">
              All 10 Planets
            </h2>
            <p className="font-mono text-xs text-mist mt-0.5">
              Level 1 of every planet is unlocked—pick any topic to start coding.
            </p>
          </div>
          <Link to="/map" className="btn-airlock text-xs py-1.5 px-3">
            <Orbit size={14} aria-hidden="true" />
            <span>3D Planet View</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {PLANETS.map((planet) => {
            const p = getIslandProgress(planet.id);
            const pct = p.totalLevels > 0 ? Math.round((p.completedCount / p.totalLevels) * 100) : 0;

            return (
              <article
                key={planet.id}
                className={`hud-panel p-4 flex flex-col justify-between gap-4 transition-all hover:border-solar/45 ${
                  p.isCompleted ? "border-emerald/40" : ""
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-ion">
                      {planet.sectorCode}
                    </span>
                    {p.isCompleted ? (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald">
                        <CheckCircle2 size={12} aria-hidden="true" /> Cleared
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-void/70 border border-starlight/10 text-mist">
                        {planet.topic}
                      </span>
                    )}
                  </div>

                  <div className="flex justify-center py-1">
                    <div
                      className="w-24 h-24 rounded-full relative flex items-center justify-center"
                      style={{
                        background: `radial-gradient(circle at 32% 30%, ${planet.visual.palette[0]}, ${planet.visual.palette[1]} 70%, #05070d 100%)`,
                        boxShadow: `0 0 28px -6px ${planet.visual.atmosphere}`,
                      }}
                    >
                      {planet.visual.hasRings && (
                        <span
                          aria-hidden="true"
                          className="absolute w-36 h-8 rounded-full border-2 pointer-events-none"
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
                    <span className="text-mist">Cleared</span>
                    <span className="text-starlight">
                      {p.completedCount} / {p.totalLevels}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-void/80 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        p.isCompleted ? "bg-emerald" : "bg-solar"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <Link
                    to={`/islands/${planet.id}`}
                    className={p.isCompleted ? "btn-airlock w-full py-1.5 text-xs" : "btn-solar w-full py-1.5 text-xs"}
                  >
                    {p.isCompleted ? "Revisit Planet" : "Launch Orbit"}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <EarnedBadges />
    </div>
  );
}
