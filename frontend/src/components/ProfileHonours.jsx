import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Award, LockKeyhole } from "lucide-react";
import { ArchiveEmblem } from "./achievements/ArchiveEmblem.jsx";
import { statusLabel } from "./achievements/archivePresentation.js";
import { presentAchievement } from "../data/cosmicAchievements.js";
import { journalDate } from "../utils/journalDate.js";

export function ProfileHonours({ achievements }) {
  const items = (achievements.items ?? []).map(presentAchievement);
  const recent = (achievements.recent ?? []).map(presentAchievement);
  const { summary } = achievements;

  const [showLocked, setShowLocked] = useState(false);
  const [featuredKey, setFeaturedKey] = useState(null);

  const earned = items
    .filter((item) => item.unlocked)
    .sort((a, b) => (Date.parse(b.unlockedAt) || 0) - (Date.parse(a.unlockedAt) || 0));
  const featured = earned.find((item) => item.key === featuredKey) ?? recent[0] ?? earned[0];
  const exhibit = featured ?? items.find((item) => item.available && item.category !== "hidden");
  const locked = items.filter((item) => !item.unlocked);
  const visible = showLocked ? locked : earned;

  return (
    <section className="hud-panel p-5 sm:p-6 h-full flex flex-col justify-between gap-5" aria-labelledby="ec-honours-title">
      <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-starlight/10 pb-3">
        <div>
          <p className="telemetry-kicker text-solar-light">
            <Award size={14} aria-hidden="true" /> Medals & Milestones
          </p>
          <h2 id="ec-honours-title" className="display-title text-2xl sm:text-3xl font-bold text-starlight mt-0.5">
            Badges
          </h2>
        </div>
        <Link className="font-mono text-xs text-ion inline-flex items-center gap-1 hover:underline" to="/achievements">
          View All <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>

      <div className="space-y-1.5">
        <div className="flex justify-between font-mono text-xs text-mist">
          <span>
            <strong className="text-starlight">{summary.unlocked} / {summary.total}</strong> badges earned
          </span>
          <span className="text-solar-light">{summary.percent}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-void/80 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-ion to-solar" style={{ width: `${summary.percent}%` }} />
        </div>
      </div>

      {exhibit && (
        <div className="p-4 rounded-lg bg-void/70 border border-solar/35 flex items-center gap-4">
          <ArchiveEmblem item={exhibit} size={68} />
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-widest text-solar-light">
              {featured ? "Featured Badge" : "Next Badge"}
            </p>
            <h3 className="font-heading font-semibold text-base text-starlight">{exhibit.name}</h3>
            <p className="text-xs text-mist mt-0.5">{featured ? exhibit.description : exhibit.condition}</p>
            {featured?.unlockedAt && (
              <time className="block font-mono text-[10px] text-ion mt-1" dateTime={featured.unlockedAt}>
                Unlocked {journalDate(featured.unlockedAt)}
              </time>
            )}
          </div>
        </div>
      )}

      <div className="flex gap-2 border-b border-starlight/10 pb-2" role="group" aria-label="Badge filter">
        <button
          type="button"
          aria-pressed={!showLocked}
          onClick={() => setShowLocked(false)}
          className={!showLocked ? "btn-solar py-1 px-3 text-xs" : "btn-airlock py-1 px-3 text-xs"}
        >
          Earned ({earned.length})
        </button>
        <button
          type="button"
          aria-pressed={showLocked}
          onClick={() => setShowLocked(true)}
          className={showLocked ? "btn-solar py-1 px-3 text-xs" : "btn-airlock py-1 px-3 text-xs"}
        >
          Locked ({locked.length})
        </button>
      </div>

      {visible.length ? (
        showLocked ? (
          <ul className="space-y-2 max-h-72 overflow-y-auto cosmic-scroll pr-1">
            {visible.map((item) => (
              <li
                key={item.key}
                className="flex items-center gap-3 p-2.5 rounded-md bg-void/55 border border-starlight/10"
              >
                <ArchiveEmblem item={item} size={40} />
                <div className="min-w-0 flex-1">
                  <h3 className="font-heading text-sm text-starlight truncate">{item.name}</h3>
                  <p className="font-mono text-[11px] text-mist">
                    {statusLabel(item)}
                    {item.progress ? ` · ${item.progress.current} / ${item.progress.target}` : ""}
                  </p>
                </div>
                <LockKeyhole size={14} className="text-mist shrink-0" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ) : (
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {visible.map((item) => (
              <li key={item.key}>
                <button
                  type="button"
                  onClick={() => setFeaturedKey(item.key)}
                  aria-pressed={featured?.key === item.key}
                  className={`w-full h-full p-3 rounded-lg border text-center flex flex-col items-center gap-2 transition-all ${
                    featured?.key === item.key
                      ? "bg-solar/15 border-solar"
                      : "bg-void/60 border-starlight/10 hover:border-starlight/30"
                  }`}
                >
                  <ArchiveEmblem item={item} size={48} />
                  <strong className="font-heading text-xs text-starlight leading-tight">{item.name}</strong>
                </button>
              </li>
            ))}
          </ul>
        )
      ) : (
        <p className="font-mono text-xs text-mist">
          {showLocked ? "All badges earned!" : "Complete your first mission to earn a badge."}
        </p>
      )}
      </div>

      <Link className="font-mono text-xs text-ion inline-flex items-center gap-1 hover:underline" to="/achievements">
        Open Badges Page <ArrowUpRight size={14} aria-hidden="true" />
      </Link>
    </section>
  );
}
