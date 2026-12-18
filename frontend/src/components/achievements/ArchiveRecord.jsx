import { ArrowUp, Award, Check, LockKeyhole, Sparkles } from "lucide-react";
import CoinDisplay from "../CoinDisplay.jsx";
import { ArchiveEmblem } from "./ArchiveEmblem.jsx";
import { recordedDate, statusLabel, statusOf } from "./archivePresentation.js";

function ArchiveRewards({ reward, earned }) {
  if (!reward?.coins && !reward?.xp && !reward?.title && !reward?.badge) return null;

  return (
    <section
      className="p-3.5 rounded-lg bg-void/70 border border-solar/30 space-y-2"
      aria-label={earned ? "Rewards earned" : "Rewards"}
    >
      <h3 className="font-mono text-[10px] uppercase tracking-widest text-solar-light">
        {earned ? "Rewards Credited" : "Completion Reward"}
      </h3>
      <ul className="flex flex-wrap gap-4 list-none p-0 m-0 font-mono text-xs text-starlight">
        {reward.coins > 0 && (
          <li className="flex items-center gap-1.5">
            <CoinDisplay coins={reward.coins} size={16} /> <span>Credits</span>
          </li>
        )}
        {reward.xp > 0 && (
          <li className="flex items-center gap-1.5 text-ion">
            <Sparkles size={15} aria-hidden="true" /> <strong>+{reward.xp} XP</strong>
          </li>
        )}
        {reward.title && (
          <li className="flex items-center gap-1.5 text-solar-light">
            <Award size={15} aria-hidden="true" /> <span>Title · {reward.title}</span>
          </li>
        )}
        {reward.badge && (
          <li className="flex items-center gap-1.5 text-emerald">
            <Award size={15} aria-hidden="true" /> <span>Fleet Crest</span>
          </li>
        )}
      </ul>
    </section>
  );
}

export function ArchiveRecord({ item, chapter, recordRef, onReturn }) {
  const { Icon } = chapter;
  const date = recordedDate(item.unlockedAt);
  const state = statusOf(item);
  const StateIcon = item.unlocked ? Check : state === "in-progress" ? Icon : LockKeyhole;

  return (
    <aside
      id="aa-active-record"
      ref={recordRef}
      tabIndex={-1}
      aria-label="Commendation inspection"
      className="hud-panel hud-reticles p-5 sm:p-6 space-y-5 lg:sticky lg:top-[calc(var(--navigation-height,72px)+1.5rem)]"
    >
      <button
        type="button"
        className="lg:hidden btn-airlock py-1 px-2.5 text-xs"
        onClick={onReturn}
      >
        <ArrowUp size={13} aria-hidden="true" /> Back to list
      </button>

      <div className="flex flex-col items-center text-center gap-3 pb-4 border-b border-starlight/10">
        <p className="telemetry-kicker text-ion">
          <Icon size={13} aria-hidden="true" /> {chapter.label}
        </p>
        <ArchiveEmblem item={item} size={112} />
        <span
          className={`inline-flex items-center gap-1.5 font-mono text-[11px] px-3 py-0.5 rounded-full border ${
            item.unlocked
              ? "bg-emerald/15 border-emerald/40 text-emerald"
              : "bg-void/70 border-starlight/15 text-mist"
          }`}
        >
          <StateIcon size={12} aria-hidden="true" /> {statusLabel(item)}
        </span>
      </div>

      <div className="space-y-4">
        <div className="text-center space-y-1">
          <h2 className="display-title text-2xl sm:text-3xl font-bold text-starlight">{item.name}</h2>
          {date && (
            <p className="font-mono text-xs text-emerald inline-flex items-center gap-1">
              <Check size={13} aria-hidden="true" /> Inscribed <time dateTime={item.unlockedAt}>{date}</time>
            </p>
          )}
          <p className="text-sm text-mist pt-1">{item.description || "Encrypted fleet commendation."}</p>
        </div>

        {item.condition && (
          <section className="pt-3 border-t border-starlight/10 space-y-1">
            <h3 className="font-mono text-[10px] uppercase tracking-widest text-mist">Directive</h3>
            <p className="text-sm text-starlight">{item.condition}</p>
          </section>
        )}

        {item.unavailable && (
          <p className="flex items-start gap-2 font-mono text-xs text-crimson">
            <LockKeyhole size={14} className="shrink-0 mt-0.5" aria-hidden="true" />
            <span>{item.unavailable}</span>
          </p>
        )}

        {item.progress && (
          <div className="space-y-1.5">
            <div className="flex justify-between font-mono text-xs text-mist">
              <span>Telemetry Progress</span>
              <strong className="text-starlight">
                {item.progress.current} / {item.progress.target}
              </strong>
            </div>
            <div className="h-1.5 rounded-full bg-void/80 overflow-hidden">
              <div
                className="h-full bg-ion"
                style={{
                  width: `${Math.min(100, Math.round((item.progress.current / (item.progress.target || 1)) * 100))}%`,
                }}
              />
            </div>
          </div>
        )}

        <ArchiveRewards reward={item.reward} earned={item.unlocked} />
      </div>
    </aside>
  );
}
