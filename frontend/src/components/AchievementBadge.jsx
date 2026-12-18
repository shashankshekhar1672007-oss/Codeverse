import { Award, Lock } from "lucide-react";
import CoinDisplay from "./CoinDisplay.jsx";
import { presentAchievement } from "../data/cosmicAchievements.js";

export default function AchievementBadge({ achievement: raw, compact = false }) {
  const achievement = presentAchievement(raw);
  const { name, description, condition, unlocked, available, progress, reward, status } = achievement;
  const Emblem = available === false || !condition ? Lock : Award;

  return (
    <article
      className={`hud-panel flex flex-col gap-2 text-center ${compact ? "p-3" : "p-4"} ${
        unlocked ? "border-solar/50" : "border-starlight/10"
      }`}
    >
      <div
        className={`mx-auto grid place-items-center rounded-full border-2 ${
          compact ? "h-11 w-11" : "h-16 w-16"
        } ${
          unlocked
            ? "bg-solar/15 border-solar-light text-solar-light shadow-solar"
            : "bg-void/80 border-starlight/15 text-mist"
        }`}
      >
        <Emblem size={compact ? 20 : 26} aria-hidden="true" />
      </div>

      <h3 className={compact ? "font-heading text-sm text-starlight" : "font-heading text-lg text-starlight"}>
        {name}
      </h3>

      {!compact && (
        <>
          <p className="font-mono text-[11px] uppercase tracking-wider text-ion">
            {unlocked ? "Unlocked" : !available ? "Offline" : status === "in-progress" ? "In Progress" : "Locked"}
          </p>
          <p className="text-xs text-mist">{description || "Hidden milestone. Keep solving missions to reveal."}</p>
          {condition && <p className="font-mono text-[11px] text-starlight/80">{condition}</p>}
          {progress && (
            <div className="space-y-1">
              <div className="h-1.5 rounded-full bg-void overflow-hidden">
                <div
                  className="h-full bg-ion"
                  style={{ width: `${Math.min(100, Math.round((progress.current / (progress.target || 1)) * 100))}%` }}
                />
              </div>
              <p className="font-mono text-[10px] text-mist">
                {progress.current} / {progress.target}
              </p>
            </div>
          )}
          {reward && (
            <div className="mt-auto border-t border-starlight/10 pt-2 text-xs font-mono text-solar-light flex justify-center">
              {reward.coins ? <CoinDisplay coins={reward.coins} size={15} /> : reward.title ? `Title · ${reward.title}` : "Bonus Badge"}
            </div>
          )}
        </>
      )}
    </article>
  );
}
