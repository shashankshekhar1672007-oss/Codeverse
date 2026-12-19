import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Flame, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import CoinDisplay from "./CoinDisplay.jsx";
import { cleanGameCopy } from "../data/cosmicMissions.js";
import { getDailyChallenge } from "../services/gameService.js";

function formatCountdown(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = String(Math.floor(totalSec / 3600)).padStart(2, "0");
  const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
  const s = String(totalSec % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

export function DailyChallengeBanner({ compact = false }) {
  const [daily, setDaily] = useState(null);
  const [remainingMs, setRemainingMs] = useState(0);

  useEffect(() => {
    let active = true;
    getDailyChallenge()
      .then((data) => {
        if (!active || !data) return;
        setDaily(data);
        setRemainingMs(data.resetsInMs || 0);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!daily?.resetsInMs) return undefined;
    const timer = setInterval(() => {
      setRemainingMs((prev) => (prev > 1000 ? prev - 1000 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [daily?.resetsInMs]);

  if (!daily || !daily.available || !daily.mission) return null;

  const { mission, claimedToday, streak, multiplier, bonusCoins } = daily;

  if (compact) {
    return (
      <Link
        to={mission.unlocked ? `/missions/${mission.id}` : `/islands/${mission.planetId}`}
        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md border font-mono text-xs no-underline transition-colors ${
          claimedToday
            ? "bg-emerald/10 border-emerald/35 text-emerald"
            : "bg-hull/75 border-starlight/15 text-solar-light hover:border-solar/50"
        }`}
        title={`Daily Challenge: ${cleanGameCopy(mission.title)}`}
      >
        <Flame size={13} aria-hidden="true" />
        <span>
          {streak > 0 ? `${streak}d Streak` : "Daily"} · {claimedToday ? "Cleared" : `+${bonusCoins}c`}
        </span>
      </Link>
    );
  }

  return (
    <section
      aria-label="Daily Challenge"
      className={`hud-panel p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 relative overflow-hidden ${
        claimedToday ? "border-emerald/40" : "border-solar/45"
      }`}
    >
      <div className="space-y-1.5 min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded border font-mono text-[10px] uppercase tracking-wider ${
              claimedToday
                ? "bg-emerald/10 border-emerald/35 text-emerald"
                : "bg-solar/10 border-solar/35 text-solar-light"
            }`}
          >
            <Flame size={12} aria-hidden="true" />
            Daily Challenge · {mission.planetName}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-xs text-ion">
            <Sparkles size={12} aria-hidden="true" />
            {streak} Day Streak{multiplier > 1 ? ` (${multiplier}x)` : ""}
          </span>
          <span className="font-mono text-[11px] text-mist">
            Resets {formatCountdown(remainingMs)}
          </span>
        </div>

        <h2 className="font-heading font-semibold text-lg sm:text-xl text-starlight truncate">
          Level {mission.level}: {cleanGameCopy(mission.title)}
        </h2>
        <p className="text-xs text-mist">
          Topic: <span className="text-starlight">{mission.topic}</span> · Clear today for{" "}
          <strong className="text-solar-light">+{bonusCoins} bonus coins</strong>
        </p>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <div className="px-3 py-2 rounded-lg bg-void/75 border border-starlight/10">
          <CoinDisplay coins={bonusCoins} size={16} />
        </div>
        {claimedToday ? (
          <span className="btn-airlock py-2 px-4 text-xs text-emerald border-emerald/40">
            <CheckCircle2 size={14} aria-hidden="true" /> Cleared Today
          </span>
        ) : (
          <Link
            to={mission.unlocked ? `/missions/${mission.id}` : `/islands/${mission.planetId}`}
            className="btn-solar py-2 px-5 text-xs"
          >
            <span>{mission.unlocked ? "Play Daily" : "Unlock Level"}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  );
}
