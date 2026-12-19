import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Crown, Lock, Rocket } from "lucide-react";
import DifficultyIndicator from "./DifficultyIndicator.jsx";
import CoinDisplay from "./CoinDisplay.jsx";
import { StarRating } from "./StarRating.jsx";
import { cleanGameCopy } from "../data/cosmicMissions.js";

export default function MissionCard({ mission, status = "locked" }) {
  const isCompleted = status === "completed";
  const isUnlocked = status === "unlocked";
  const title = cleanGameCopy(mission.title);

  return (
    <div
      className={`hud-panel p-4 sm:p-5 transition-all hover:-translate-y-0.5 ${
        isCompleted
          ? "border-emerald/40 bg-emerald/[0.04]"
          : isUnlocked
          ? mission.isBoss
            ? "border-crimson/55 hover:border-solar shadow-hud"
            : "border-solar/45 hover:border-solar shadow-hud"
          : "opacity-55 border-starlight/10"
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          {isCompleted ? (
            <span className="w-9 h-9 rounded-full bg-emerald/15 border border-emerald/50 text-emerald flex items-center justify-center shrink-0">
              <CheckCircle2 size={18} aria-hidden="true" />
            </span>
          ) : isUnlocked ? (
            <span
              className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border ${
                mission.isBoss
                  ? "bg-crimson/15 border-crimson/60 text-crimson shadow-[0_0_12px_rgba(239,68,68,0.28)]"
                  : "bg-solar/15 border-solar/60 text-solar-light shadow-[0_0_12px_rgba(245,158,11,0.25)]"
              }`}
            >
              {mission.isBoss ? <Crown size={17} aria-hidden="true" /> : <Rocket size={17} aria-hidden="true" />}
            </span>
          ) : (
            <span className="w-9 h-9 rounded-full bg-void/80 border border-starlight/15 text-mist flex items-center justify-center shrink-0">
              <Lock size={15} aria-hidden="true" />
            </span>
          )}

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-heading font-semibold text-base sm:text-lg text-starlight leading-snug">
                Level {mission.level}: {title}
              </h3>
              {mission.isBoss && (
                <span className="px-2 py-0.5 rounded bg-crimson/15 border border-crimson/45 font-mono text-[10px] uppercase tracking-wider text-crimson">
                  Boss
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3 mt-1">
              <DifficultyIndicator difficulty={mission.difficulty} />
              {isCompleted && mission.stars > 0 && <StarRating stars={mission.stars} size={12} />}
              <span className="font-mono text-[11px] text-mist">
                {isCompleted
                  ? mission.bestTimeMs != null
                    ? `Cleared · ${mission.bestTimeMs}ms`
                    : "Cleared"
                  : isUnlocked
                  ? mission.isBoss
                    ? "Timed Boss Level"
                    : "Open"
                  : `Clear Level ${mission.level - 1} first`}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-starlight/10">
          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="text-ion">+{mission.xp || 50} XP</span>
            <CoinDisplay coins={mission.coins || 25} size={14} />
          </div>

          {isCompleted ? (
            <Link to={`/missions/${mission.id}`} className="btn-airlock py-1.5 px-3 text-xs">
              Replay
            </Link>
          ) : isUnlocked ? (
            <Link to={`/missions/${mission.id}`} className="btn-solar py-1.5 px-4 text-xs">
              <span>Play</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          ) : (
            <span className="font-mono text-[11px] text-mist inline-flex items-center gap-1 px-2">
              <Lock size={12} aria-hidden="true" /> Locked
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
