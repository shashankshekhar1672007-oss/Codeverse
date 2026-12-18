import { ArrowRight, Award, Orbit, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useAchievements } from "../hooks/useAchievements.js";
import { presentAchievement } from "../data/cosmicAchievements.js";
import { recordedDate } from "./achievements/archivePresentation.js";

export function EarnedBadges() {
  const { result, error, retry } = useAchievements({ live: true });
  const summary = result?.summary;
  const earned = (result?.items ?? [])
    .filter((item) => item.unlocked)
    .sort((a, b) => (Date.parse(b.unlockedAt) || 0) - (Date.parse(a.unlockedAt) || 0))
    .slice(0, 4)
    .map(presentAchievement);

  const [featured, ...others] = earned;
  const date = recordedDate(featured?.unlockedAt);

  return (
    <section className="hud-panel overflow-hidden" aria-labelledby="eh-heading">
      <header className="relative p-5 sm:p-6 border-b border-starlight/10 flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-hull via-cosmos to-void">
        <div>
          <p className="telemetry-kicker text-solar-light">
            <Orbit size={14} aria-hidden="true" /> Space Explorer Commendations
          </p>
          <h2 id="eh-heading" className="display-title text-2xl sm:text-3xl font-bold text-starlight mt-1">
            Earned Honours
          </h2>
        </div>
        <Link to="/achievements" className="btn-airlock text-xs">
          <span>Honours Vault</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </header>

      {error && (
        <div className="p-5 flex items-center gap-3 text-sm text-crimson">
          <p role="alert">{error}</p>
          <button type="button" onClick={retry} className="btn-airlock text-xs">
            Retry
          </button>
        </div>
      )}

      {!result && !error && (
        <p className="p-5 font-mono text-xs text-mist" role="status">
          Synchronizing commendations...
        </p>
      )}

      {summary && (
        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-starlight/10">
            <div className="space-y-1.5 flex-1 min-w-[200px]">
              <p className="font-mono text-xs text-mist">
                <strong className="text-starlight text-sm">{summary.unlocked}</strong> of {summary.total} commendations unlocked ({summary.percent}%)
              </p>
              <div className="h-1.5 rounded-full bg-void/80 overflow-hidden max-w-md border border-starlight/10">
                <div className="h-full bg-gradient-to-r from-ion to-solar-light" style={{ width: `${summary.percent}%` }} />
              </div>
            </div>
            {summary.titles?.length > 0 && (
              <div className="font-mono text-xs text-solar-light">
                Titles: {summary.titles.join(" · ")}
              </div>
            )}
          </div>

          {featured ? (
            <div className="grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-4">
              <article className="p-4 rounded-lg bg-gradient-to-br from-solar/15 via-hull/80 to-void border border-solar/40 flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-void/80 border border-solar/60 flex items-center justify-center text-solar-light shrink-0 shadow-solar">
                  <Award size={28} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-solar-light">
                    Latest Commendation
                  </span>
                  <h3 className="font-heading font-semibold text-lg text-starlight">{featured.name}</h3>
                  <p className="text-xs text-mist mt-0.5">{featured.description}</p>
                  {date && <p className="font-mono text-[10px] text-ion mt-1">{date}</p>}
                </div>
              </article>

              {others.length > 0 && (
                <ul className="grid grid-cols-3 gap-2.5">
                  {others.map((item) => (
                    <li
                      key={item.key}
                      className="p-3 rounded-lg bg-void/60 border border-starlight/10 flex flex-col items-center justify-center text-center gap-1.5"
                    >
                      <Sparkles size={18} className="text-ion" aria-hidden="true" />
                      <span className="font-heading text-xs text-starlight leading-tight">{item.name}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <p className="font-mono text-xs text-mist">
              Clear your first planetary coding mission to unlock your initial commendation.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
