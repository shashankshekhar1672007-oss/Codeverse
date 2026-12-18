import { useState } from "react";
import { ArrowRight, Cpu, Orbit } from "lucide-react";
import { Link } from "react-router-dom";
import { PLANETS } from "../data/planets.js";
import { Planet3D } from "./Planet3D.jsx";

export function ExpeditionAtlas() {
  const [activePlanet, setActivePlanet] = useState(PLANETS[0]);

  return (
    <div className="grid lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.42fr)] gap-6 items-stretch">
      <ul
        className="hud-panel p-2.5 flex flex-col justify-between divide-y divide-starlight/10 h-full"
        aria-label="Planetary Sectors"
      >
        {PLANETS.map((planet, index) => {
          const active = planet.id === activePlanet.id;
          return (
            <li key={planet.id} className="flex-1 flex">
              <button
                type="button"
                aria-pressed={active}
                onClick={() => setActivePlanet(planet)}
                className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-md text-left transition-all ${
                  active
                    ? "bg-solar/15 border border-solar/45 shadow-[inset_3px_0_0_rgb(var(--c-solar))]"
                    : "hover:bg-hull-light/50 border border-transparent"
                }`}
              >
                <span className="font-mono text-xs text-solar-light/90 w-6 shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-heading font-semibold text-sm sm:text-[15px] text-starlight truncate leading-tight">
                    {planet.name}
                  </span>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-mist/80 truncate mt-0.5">
                    {planet.topic} · {planet.totalLevels} Missions
                  </span>
                </span>
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0 transition-transform"
                  style={{
                    backgroundColor: planet.visual.atmosphere,
                    boxShadow: active ? `0 0 10px ${planet.visual.atmosphere}` : "none",
                    transform: active ? "scale(1.15)" : "scale(1)",
                  }}
                />
              </button>
            </li>
          );
        })}
      </ul>

      <div className="hud-panel hud-reticles p-6 sm:p-8 flex flex-col justify-between h-full relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full blur-3xl opacity-25 transition-colors duration-500"
          style={{ background: activePlanet.visual.atmosphere }}
        />

        <div className="flex flex-wrap items-center justify-between gap-2 z-10">
          <span className="telemetry-kicker text-ion">
            <Orbit size={14} aria-hidden="true" />
            {activePlanet.sectorCode} · {activePlanet.subtitle}
          </span>
          <span className="font-mono text-xs px-3 py-1 rounded-full bg-void/70 border border-starlight/15 text-solar-light">
            {activePlanet.topic}
          </span>
        </div>

        <div className="my-4 flex-1 flex flex-col items-center justify-center relative z-10">
          <div className="relative w-full h-[270px] sm:h-[320px] flex items-center justify-center">
            <span className="pointer-events-none select-none absolute display-title text-[4.5rem] sm:text-[6.25rem] font-extrabold text-starlight/[0.06] whitespace-nowrap">
              {activePlanet.name}
            </span>
            <Planet3D key={activePlanet.id} planet={activePlanet} fill showMoons />
          </div>
          <p className="font-mono text-[10px] text-mist/75 tracking-[0.22em] uppercase mt-1">
            Drag to rotate planet in 3D
          </p>
        </div>

        <div className="space-y-4 z-10 border-t border-starlight/10 pt-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0 flex-1">
              <h3 className="display-title text-3xl sm:text-4xl font-bold text-starlight">
                {activePlanet.name}
              </h3>
              <p className="text-sm text-mist mt-1.5 max-w-xl leading-relaxed">
                {activePlanet.description}
              </p>
            </div>
            <Link to="/map" className="btn-orbit-pill py-2.5 px-5 text-xs shrink-0">
              <span>Play This World</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-starlight/10 font-mono text-xs">
            <div className="rounded-md bg-void/45 border border-starlight/10 px-3 py-2">
              <dt className="text-mist/65 uppercase text-[10px]">Atmosphere</dt>
              <dd className="text-starlight mt-0.5 truncate">{activePlanet.telemetry.atmosphere}</dd>
            </div>
            <div className="rounded-md bg-void/45 border border-starlight/10 px-3 py-2">
              <dt className="text-mist/65 uppercase text-[10px]">Temp</dt>
              <dd className="text-starlight mt-0.5">{activePlanet.telemetry.temperature}</dd>
            </div>
            <div className="rounded-md bg-void/45 border border-starlight/10 px-3 py-2">
              <dt className="text-mist/65 uppercase text-[10px]">Gravity</dt>
              <dd className="text-starlight mt-0.5">{activePlanet.telemetry.gravity}</dd>
            </div>
            <div className="rounded-md bg-void/45 border border-starlight/10 px-3 py-2">
              <dt className="text-mist/65 uppercase text-[10px]">Clear Bonus</dt>
              <dd className="text-solar-light mt-0.5 flex items-center gap-1 truncate">
                <Cpu size={12} aria-hidden="true" /> +{activePlanet.completionReward.xp} XP
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
