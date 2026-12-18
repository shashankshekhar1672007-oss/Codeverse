import { Award, Orbit } from "lucide-react";
import { useProgression } from "../game/progression.js";
import CoinDisplay from "./CoinDisplay.jsx";
import { EquippedBackdropLayer } from "./EquippedBackdropLayer.jsx";
import { Planet3D } from "./Planet3D.jsx";

export default function IslandInfoPanel({ island }) {
  const progress = useProgression(island?.id);
  if (!island) return null;

  const totalLevels = island.totalLevels || 5;
  const completedCount = progress.completedCount || 0;
  const pct = totalLevels > 0 ? Math.round((completedCount / totalLevels) * 100) : 0;

  return (
    <aside className="hud-panel p-5 sm:p-6 space-y-5 overflow-hidden relative">
      <EquippedBackdropLayer
        imageClassName="opacity-20"
        overlayStyle="linear-gradient(180deg, rgba(5,7,13,0.72) 0%, rgba(5,7,13,0.92) 100%)"
      />
      <div
        className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full blur-3xl opacity-20"
        style={{ background: island.visual?.atmosphere || "#38bdf8" }}
      />

      <div className="flex items-start justify-between gap-3 border-b border-starlight/10 pb-3 relative z-10">
        <div>
          <span className="telemetry-kicker text-ion">
            <Orbit size={13} aria-hidden="true" />
            {island.sectorCode || `SEC-0${island.order}`} · {island.topic}
          </span>
          <h1 className="display-title text-3xl sm:text-4xl font-bold text-starlight mt-1">
            {island.name}
          </h1>
        </div>
      </div>

      <div className="w-full h-[230px] relative z-10">
        <Planet3D key={island.id} planet={island} fill />
      </div>

      <div className="space-y-2 relative z-10">
        <p className="font-mono text-[11px] uppercase tracking-widest text-solar-light">
          {island.tagline || island.subtitle}
        </p>
        <p className="text-sm text-mist leading-relaxed">{island.description}</p>
      </div>

      <div className="grid grid-cols-3 gap-2.5 text-center relative z-10">
        <div className="p-2.5 rounded-md bg-void/70 border border-starlight/10">
          <div className="font-mono text-lg font-semibold text-starlight">{totalLevels}</div>
          <div className="font-mono text-[10px] uppercase text-mist">Missions</div>
        </div>
        <div className="p-2.5 rounded-md bg-void/70 border border-emerald/25">
          <div className="font-mono text-lg font-semibold text-emerald">{completedCount}</div>
          <div className="font-mono text-[10px] uppercase text-mist">Cleared</div>
        </div>
        <div className="p-2.5 rounded-md bg-void/70 border border-solar/25">
          <div className="font-mono text-lg font-semibold text-solar-light">{totalLevels - completedCount}</div>
          <div className="font-mono text-[10px] uppercase text-mist">Remaining</div>
        </div>
      </div>

      <div className="space-y-1.5 relative z-10">
        <div className="flex justify-between font-mono text-[11px] text-mist">
          <span>Sector Clearance</span>
          <span className="text-starlight">{pct}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-void/80 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-ion to-emerald" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="p-3.5 rounded-md bg-void/65 border border-solar/30 space-y-1.5 relative z-10">
        <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-solar-light">
          <Award size={14} aria-hidden="true" /> Sector Bonus (On Clear)
        </div>
        <p className="font-heading text-sm font-medium text-starlight">
          {island.completionReward?.artifact || "Planetary Artifact"}
        </p>
        <div className="flex items-center gap-4 font-mono text-xs pt-0.5">
          <span className="text-ion">+{island.completionReward?.xp || 300} XP</span>
          <CoinDisplay coins={island.completionReward?.coins || 150} size={14} />
        </div>
      </div>
    </aside>
  );
}
