import XPBar from "./XPBar.jsx";
import CoinDisplay from "./CoinDisplay.jsx";
import AvatarPreview from "./AvatarPreview.jsx";
import { getRankProgress } from "../game/rankProgress.js";
import { resolveAvatar } from "../data/avatars.js";

export default function PlayerProfileSummary({ player, portrait, title, children }) {
  if (!player) return null;

  const { xp, level, xpToNext } = getRankProgress(player.xp);
  const coins = player.coins || 0;
  const pilot = resolveAvatar(player.avatar);

  return (
    <div className="hud-panel hud-reticles p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
      {portrait ?? <AvatarPreview avatar={player.avatar} size={74} />}
      <div className="flex-1 w-full space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="telemetry-kicker text-ion">{pilot.callsign} · {pilot.name}</span>
            <h2 className="display-title text-2xl sm:text-3xl font-bold text-starlight mt-0.5">
              {player.username}
            </h2>
          </div>
          <div className="px-3.5 py-1.5 rounded-md bg-void/70 border border-starlight/15">
            <CoinDisplay coins={coins} size={19} />
          </div>
        </div>
        <p className="font-mono text-xs text-mist">{title || `${pilot.role} · Codeverse`}</p>
        <XPBar xp={xp} xpToNext={xpToNext} level={level} />
        {children}
      </div>
    </div>
  );
}
