import { ArrowRight, Rocket } from "lucide-react";
import CoinDisplay from "../CoinDisplay.jsx";
import { ArchiveEmblem } from "./ArchiveEmblem.jsx";
import { recordedDate } from "./archivePresentation.js";

export function ArchiveIntroduction({ summary, latest, onOpen }) {
  const date = recordedDate(latest?.unlockedAt);
  const age = Date.now() - Date.parse(latest?.unlockedAt);
  const recent = age >= 0 && age < 5 * 60 * 1000;

  return (
    <header className="hud-panel hud-reticles overflow-hidden">
      <div className="relative min-h-[210px] sm:min-h-[250px] flex items-center p-6 sm:p-10">
        <img
          src="/assets/scenes/observatory-hero.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover -z-20"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: "linear-gradient(95deg, rgba(5,7,13,0.92) 0%, rgba(5,7,13,0.68) 55%, rgba(5,7,13,0.3) 100%)",
          }}
        />
        <div className="max-w-2xl space-y-2">
          <p className="telemetry-kicker text-solar-light">
            <Rocket size={14} aria-hidden="true" /> Codeverse Command Archive
          </p>
          <h1 className="display-title text-4xl sm:text-6xl font-bold text-starlight">
            Hall of Commendations
          </h1>
          <p className="text-sm sm:text-base text-mist">
            From your first orbital launch to charting all ten planetary systems, every honour is recorded in your Star Log.
          </p>
        </div>
      </div>

      {summary && (
        <div className="p-5 sm:p-6 border-t border-starlight/10 bg-cosmos/80 space-y-4">
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="border-l-2 border-solar/50 pl-3">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-mist">Unlocked</dt>
              <dd className="font-mono text-2xl font-semibold text-starlight mt-0.5">
                {summary.unlocked} <span className="text-sm text-mist">/ {summary.total}</span>
              </dd>
            </div>
            <div className="border-l-2 border-ion/50 pl-3">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-mist">Available</dt>
              <dd className="font-mono text-2xl font-semibold text-starlight mt-0.5">{summary.available}</dd>
            </div>
            <div className="border-l-2 border-emerald/50 pl-3">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-mist">Completion</dt>
              <dd className="font-mono text-2xl font-semibold text-emerald mt-0.5">{summary.percent}%</dd>
            </div>
            <div className="border-l-2 border-solar-light/50 pl-3">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-mist">Bonus Credits</dt>
              <dd className="mt-1">
                <CoinDisplay coins={summary.coinsEarned} size={18} className="text-lg" />
              </dd>
            </div>
          </dl>

          <div className="h-1.5 rounded-full bg-void/80 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-ion via-solar to-solar-light"
              style={{ width: `${summary.percent}%` }}
            />
          </div>

          {summary.titles?.length > 0 && (
            <p className="font-mono text-xs text-solar-light">
              Earned Explorer Titles: <span className="text-starlight">{summary.titles.join(" · ")}</span>
            </p>
          )}
        </div>
      )}

      {latest && (
        <button
          type="button"
          onClick={() => onOpen(latest.key)}
          className={`w-full flex items-center gap-4 px-5 sm:px-6 py-3.5 border-t border-starlight/10 text-left hover:bg-hull-light/50 transition-colors ${
            recent ? "bg-solar/10" : "bg-void/60"
          }`}
        >
          <ArchiveEmblem item={latest} size={46} />
          <span className="flex-1 min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-widest text-solar-light block">
              {recent ? "New Commendation Inscribed" : "Latest Commendation"}
            </span>
            <strong className="font-heading text-base text-starlight">{latest.name}</strong>
          </span>
          {date && (
            <time className="font-mono text-xs text-mist hidden sm:inline" dateTime={latest.unlockedAt}>
              {date}
            </time>
          )}
          <ArrowRight size={16} className="text-solar-light shrink-0" aria-hidden="true" />
        </button>
      )}
    </header>
  );
}
