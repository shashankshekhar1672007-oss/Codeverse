import { Link } from "react-router-dom";
import { LogOut, Rocket } from "lucide-react";
import { getRankProgress } from "../game/rankProgress.js";
import { useAuth } from "../hooks/useAuth.js";
import CoinDisplay from "./CoinDisplay.jsx";
import { EquippedBackdropLayer } from "./EquippedBackdropLayer.jsx";
import { EquippedPortrait } from "./EquippedPortrait.jsx";

export function ProfileShowcase({ player, avatar, equipment, title }) {
  const { isDemo, logout } = useAuth();
  const { level: rank, xp, xpToNext } = getRankProgress(player.xp);
  const pct = Math.min(100, Math.round((xp / (xpToNext || 1)) * 100));
  const rankTier = rank >= 8 ? "Commander" : rank >= 4 ? "Navigator" : "Cadet";

  return (
    <header className="hud-panel relative overflow-hidden grid lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]" aria-labelledby="chronicle-title">
      <EquippedBackdropLayer
        imageClassName="opacity-25"
        overlayStyle="linear-gradient(95deg, rgba(5,7,13,0.92) 0%, rgba(5,7,13,0.78) 55%, rgba(5,7,13,0.55) 100%)"
      />
      <figure className="relative z-10 p-5 sm:p-6 bg-void/50 border-b lg:border-b-0 lg:border-r border-starlight/10 flex flex-col items-center justify-center gap-3">
        <EquippedPortrait avatar={avatar} equipment={equipment} showcase />
        <figcaption className="font-mono text-xs text-mist">
          {avatar.callsign} · {avatar.tier} // <strong className="text-starlight">{avatar.name}</strong>
        </figcaption>
      </figure>

      <div className="p-6 sm:p-8 flex flex-col justify-center space-y-5 relative">
        <div>
          <p className="telemetry-kicker text-solar-light">
            <Rocket size={14} aria-hidden="true" /> Explorer Profile
          </p>
          <h1 id="chronicle-title" className="display-title text-4xl sm:text-5xl font-bold text-starlight mt-1">
            {player.username}
          </h1>
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span className="font-mono text-xs text-ion uppercase tracking-wider">
              {title || avatar.role || "Space Explorer"}
            </span>
            {isDemo && (
              <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded bg-ion/15 border border-ion/40 text-ion">
                Demo Explorer
              </span>
            )}
          </div>
          <p className="text-sm text-mist mt-2 max-w-xl">{avatar.description}</p>
        </div>

        <dl className="grid grid-cols-3 gap-4 border-y border-starlight/10 py-4">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-widest text-mist">Level</dt>
            <dd className="font-mono text-2xl font-semibold text-starlight mt-0.5">{rank}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-widest text-mist">Rank Tier</dt>
            <dd className="font-mono text-2xl font-semibold text-ion mt-0.5">{rankTier}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-widest text-mist">Coins</dt>
            <dd className="mt-1">
              <CoinDisplay coins={player.coins} size={20} className="text-lg" />
            </dd>
          </div>
        </dl>

        <div className="space-y-2">
          <div className="flex justify-between font-mono text-xs">
            <span className="text-mist">Progress to Level {rank + 1}</span>
            <strong className="text-starlight">
              {xp} / {xpToNext} XP
            </strong>
          </div>
          <div className="h-2 rounded-full bg-void/80 overflow-hidden border border-starlight/10">
            <div
              className="h-full bg-gradient-to-r from-ion via-solar to-solar-light"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {Object.keys(equipment).length === 0 && (
          <p className="font-mono text-xs text-mist">
            No gear equipped yet. Visit Explorers or Gear Shop to customize your suit.
          </p>
        )}

        <div className="flex flex-wrap gap-3">
          <Link className="btn-solar py-2 px-4 text-xs" to="/avatar">
            Customize Explorer
          </Link>
          <Link className="btn-airlock py-2 px-4 text-xs" to="/map">
            Open 3D Star Map
          </Link>
          <Link className="btn-airlock py-2 px-4 text-xs" to="/puzzles">
            Open Puzzles
          </Link>
          <button
            type="button"
            onClick={logout}
            className="btn-airlock py-2 px-4 text-xs text-mist hover:text-crimson hover:border-crimson/40"
          >
            <LogOut size={13} aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
