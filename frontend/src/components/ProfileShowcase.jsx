import { Link } from "react-router-dom";
import { Rocket } from "lucide-react";
import { getRankProgress } from "../game/rankProgress.js";
import CoinDisplay from "./CoinDisplay.jsx";
import { EquippedPortrait } from "./EquippedPortrait.jsx";

export function ProfileShowcase({ player, avatar, equipment, title }) {
  const { level: rank, xp, xpToNext } = getRankProgress(player.xp);
  const pct = Math.min(100, Math.round((xp / (xpToNext || 1)) * 100));

  return (
    <header className="hud-panel hud-reticles overflow-hidden grid lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]" aria-labelledby="chronicle-title">
      <figure className="p-5 sm:p-6 bg-void/60 border-b lg:border-b-0 lg:border-r border-starlight/10 flex flex-col items-center justify-center gap-3">
        <EquippedPortrait avatar={avatar} equipment={equipment} showcase />
        <figcaption className="font-mono text-xs text-mist">
          ACTIVE EXPLORER // <strong className="text-starlight">{avatar.name}</strong>
        </figcaption>
      </figure>

      <div className="p-6 sm:p-8 flex flex-col justify-center space-y-5 relative">
        <div>
          <p className="telemetry-kicker text-solar-light">
            <Rocket size={14} aria-hidden="true" /> Space Explorer Star Log
          </p>
          <h1 id="chronicle-title" className="display-title text-4xl sm:text-5xl font-bold text-starlight mt-1">
            {player.username}
          </h1>
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span className="font-mono text-xs text-ion uppercase tracking-wider">
              {title || avatar.role || "Space Explorer"}
            </span>
          </div>
          <p className="text-sm text-mist mt-2 max-w-xl">{avatar.description}</p>
        </div>

        <dl className="grid grid-cols-3 gap-4 border-y border-starlight/10 py-4">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-widest text-mist">Explorer Level</dt>
            <dd className="font-mono text-2xl font-semibold text-starlight mt-0.5">{player.level ?? rank}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-widest text-mist">Flight Rank</dt>
            <dd className="font-mono text-2xl font-semibold text-ion mt-0.5">R-{rank}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-widest text-mist">Star Credits</dt>
            <dd className="mt-1">
              <CoinDisplay coins={player.coins} size={20} className="text-lg" />
            </dd>
          </div>
        </dl>

        <div className="space-y-2">
          <div className="flex justify-between font-mono text-xs">
            <span className="text-mist">Progress to Rank {rank + 1}</span>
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
            Standard EVA suit active. Visit the Explorer Bay to equip acquired gear.
          </p>
        )}

        <div className="flex flex-wrap gap-3">
          <Link className="btn-solar py-2 px-4 text-xs" to="/avatar">
            Customize Explorer
          </Link>
          <Link className="btn-airlock py-2 px-4 text-xs" to="/map">
            Open 3D Star Atlas
          </Link>
        </div>
      </div>
    </header>
  );
}
