import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, CheckCircle2, Layers, Lock, Orbit, Rocket, Shuffle, X } from "lucide-react";
import { GalaxyAtlas3D } from "../components/GalaxyAtlas3D.jsx";
import { PLANETS } from "../data/planets.js";
import { getActivePlanet } from "../game/explorerPosition.js";
import { getIslandProgress, useProgression } from "../game/progression.js";
import { getIsland, getIslands } from "../services/gameService.js";
import CoinDisplay from "../components/CoinDisplay.jsx";
import { DailyChallengeBanner } from "../components/DailyChallengeBanner.jsx";
import { cleanGameCopy } from "../data/cosmicMissions.js";

export default function WorldMap() {
  const navigate = useNavigate();
  const overall = useProgression();
  const initialPlanet = getActivePlanet(PLANETS, getIslandProgress);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(0, PLANETS.findIndex((p) => p.id === initialPlanet?.id))
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sectorData, setSectorData] = useState(null);
  const [warping, setWarping] = useState(false);

  async function warpRandomLevel() {
    if (warping) return;
    setWarping(true);
    try {
      const islands = await getIslands();
      const allLevels = islands.flatMap((isl) => isl.levels || []);
      const uncompletedUnlocked = allLevels.filter((lvl) => lvl.status === "unlocked");
      const pool = uncompletedUnlocked.length ? uncompletedUnlocked : allLevels.filter((lvl) => lvl.status !== "locked");
      if (pool.length) {
        const chosen = pool[Math.floor(Math.random() * pool.length)];
        navigate(`/missions/${chosen.id}`);
      }
    } catch {
      // ignore fallback
    } finally {
      setWarping(false);
    }
  }

  const count = PLANETS.length;
  const prevIndex = (activeIndex - 1 + count) % count;
  const nextIndex = (activeIndex + 1) % count;
  const planet = PLANETS[activeIndex];
  const prevPlanet = PLANETS[prevIndex];
  const nextPlanet = PLANETS[nextIndex];
  const progress = getIslandProgress(planet.id);
  const pct = progress.totalLevels > 0 ? Math.round((progress.completedCount / progress.totalLevels) * 100) : 0;

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "ArrowLeft") setActiveIndex((i) => (i - 1 + count) % count);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i + 1) % count);
      if (e.key === "Escape") setDrawerOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [count]);

  useEffect(() => {
    if (!drawerOpen) return;
    let active = true;
    setSectorData(null);
    getIsland(planet.id)
      .then((data) => {
        if (active) setSectorData(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [drawerOpen, planet.id]);

  return (
    <div className="relative min-h-[calc(100dvh-7.5rem)] flex flex-col justify-between overflow-hidden bg-void/40">
      {/* Top Minimal Atlas Bar */}
      <div className="relative z-20 max-w-[92rem] w-full mx-auto px-4 sm:px-8 pt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="telemetry-kicker text-solar-light">
            <Orbit size={14} aria-hidden="true" />
            Star Map · {planet.sectorCode}
          </span>
          <span className="hidden sm:inline font-mono text-xs text-mist">
            // {overall.completedIslands}/{overall.totalIslands} Planets Cleared
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <DailyChallengeBanner compact />
          <button
            type="button"
            onClick={warpRandomLevel}
            disabled={warping}
            className="btn-airlock py-1.5 px-3 text-xs"
            title="Jump to a random open level"
          >
            <Shuffle size={14} aria-hidden="true" />
            <span>{warping ? "Warping..." : "Random Level"}</span>
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            className="btn-airlock py-1.5 px-3 text-xs"
            aria-expanded={drawerOpen}
          >
            <Layers size={14} aria-hidden="true" />
            <span>View Missions</span>
          </button>
        </div>
      </div>

      {/* Center 3D Planetary Stage */}
      <div className="relative flex-1 min-h-[430px] sm:min-h-[520px] flex items-center justify-center">
        <div className="pointer-events-none absolute inset-x-0 top-6 sm:top-8 flex flex-col items-center justify-center z-0 overflow-hidden px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={planet.id}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 1.04 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <p className="font-mono text-xs uppercase tracking-[0.35em] text-ion/90 mb-1">
                {planet.topic}
              </p>
              <h1 className="display-title text-[14vw] sm:text-[9.5rem] lg:text-[11.5rem] font-extrabold text-starlight/90 tracking-[0.04em] leading-none select-none">
                {planet.name}
              </h1>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative z-10 w-full h-[430px] sm:h-[520px]">
          <GalaxyAtlas3D
            planets={PLANETS}
            activeIndex={activeIndex}
            onSelectIndex={(idx) => setActiveIndex(idx)}
          />
        </div>

        {/* Left Flanking Planet Control */}
        <button
          type="button"
          onClick={() => setActiveIndex(prevIndex)}
          aria-label={`Previous planet: ${prevPlanet.name}`}
          className="group absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 z-20 flex flex-col items-start gap-2 text-left"
        >
          <span className="font-mono text-[11px] uppercase tracking-widest text-mist group-hover:text-starlight transition-colors">
            ← {String(prevIndex + 1).padStart(2, "0")}
          </span>
          <span className="font-heading font-semibold text-sm sm:text-base text-starlight/85 group-hover:text-solar-light transition-colors hidden sm:block">
            {prevPlanet.name}
          </span>
          <span className="w-10 h-10 rounded-full bg-void/70 border border-starlight/25 backdrop-blur-md flex items-center justify-center text-starlight group-hover:border-solar group-hover:bg-solar/20 transition-all">
            <ArrowLeft size={16} aria-hidden="true" />
          </span>
        </button>

        {/* Right Flanking Planet Control */}
        <button
          type="button"
          onClick={() => setActiveIndex(nextIndex)}
          aria-label={`Next planet: ${nextPlanet.name}`}
          className="group absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 z-20 flex flex-col items-end gap-2 text-right"
        >
          <span className="font-mono text-[11px] uppercase tracking-widest text-mist group-hover:text-starlight transition-colors">
            {String(nextIndex + 1).padStart(2, "0")} →
          </span>
          <span className="font-heading font-semibold text-sm sm:text-base text-starlight/85 group-hover:text-solar-light transition-colors hidden sm:block">
            {nextPlanet.name}
          </span>
          <span className="w-10 h-10 rounded-full bg-void/70 border border-starlight/25 backdrop-blur-md flex items-center justify-center text-starlight group-hover:border-solar group-hover:bg-solar/20 transition-all">
            <ArrowRight size={16} aria-hidden="true" />
          </span>
        </button>

        <div className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
          <Link to={`/islands/${planet.id}`} className="btn-orbit-pill">
            <span>Explore {planet.name}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Bottom 4-Column Planet Details Strip */}
      <div className="relative z-20 border-t border-starlight/10 bg-void/80 backdrop-blur-xl">
        <div className="max-w-[92rem] mx-auto px-4 sm:px-8 py-4 space-y-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-mist">Topic</p>
              <p className="font-heading font-semibold text-lg sm:text-xl text-starlight mt-0.5 truncate">
                {planet.topic}
              </p>
              <div className="mt-2 h-1 rounded-full bg-starlight/10 overflow-hidden">
                <div className="h-full bg-solar" style={{ width: `${Math.max(12, pct)}%` }} />
              </div>
              <p className="font-mono text-[10px] text-mist mt-1">{planet.subtitle}</p>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-mist">Missions</p>
              <p className="font-mono font-semibold text-lg sm:text-xl text-starlight mt-0.5">
                {progress.completedCount} / {progress.totalLevels}
              </p>
              <div className="mt-2 h-1 rounded-full bg-starlight/10 overflow-hidden">
                <div className="h-full bg-emerald" style={{ width: `${pct}%` }} />
              </div>
              <p className="font-mono text-[10px] text-mist mt-1">{pct}% completed</p>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-mist">Sector Bonus</p>
              <p className="font-mono font-semibold text-lg sm:text-xl text-solar-light mt-0.5">
                +{planet.completionReward.xp} XP
              </p>
              <div className="mt-2 h-1 rounded-full bg-starlight/10 overflow-hidden">
                <div
                  className={`h-full ${progress.isCompleted ? "bg-emerald w-full" : "bg-solar-light w-4/5"}`}
                />
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-[10px] font-mono text-mist">
                <CoinDisplay coins={planet.completionReward.coins} size={12} />
                <span className={progress.isCompleted ? "text-emerald" : ""}>
                  {progress.isCompleted ? "Claimed" : "planet clear bonus"}
                </span>
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-mist">Status</p>
              <p
                className={`font-heading font-semibold text-lg sm:text-xl mt-0.5 ${
                  progress.isCompleted ? "text-emerald" : "text-ion"
                }`}
              >
                {progress.isCompleted ? "Cleared" : "Active"}
              </p>
              <div className="mt-2 h-1 rounded-full bg-starlight/10 overflow-hidden">
                <div
                  className={`h-full ${progress.isCompleted ? "bg-emerald w-full" : "bg-ion w-1/2"}`}
                />
              </div>
              <p className="font-mono text-[10px] text-mist mt-1">
                {progress.isCompleted ? "Sector bonus earned" : "Level 1 unlocked"}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 pt-1 flex-wrap" aria-label="Jump to planet">
            {PLANETS.map((p, idx) => {
              const pProg = getIslandProgress(p.id);
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  title={`${p.name} (${p.topic})`}
                  className={`px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider border transition-all ${
                    isSelected
                      ? "bg-solar/20 border-solar text-solar-light"
                      : pProg.isCompleted
                      ? "bg-emerald/10 border-emerald/35 text-emerald hover:border-emerald"
                      : "bg-hull/50 border-starlight/10 text-mist hover:text-starlight hover:border-starlight/30"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")} {p.name.split(" ")[0]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Animated Slide-over Sector Missions Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            key="sector-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 top-[var(--navigation-height,72px)] z-40 bg-void/50 backdrop-blur-[2px] flex justify-end"
          >
            <motion.aside
              key="sector-drawer-panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              onClick={(event) => event.stopPropagation()}
              aria-label="Orbital Missions"
              className="w-full max-w-md h-full hud-panel rounded-none border-l border-starlight/15 p-5 flex flex-col gap-4 overflow-y-auto cosmic-scroll"
            >
              <div className="flex items-start justify-between gap-3 border-b border-starlight/10 pb-3">
                <div>
                  <span className="telemetry-kicker text-ion">{planet.sectorCode} // {planet.topic}</span>
                  <h2 className="display-title text-2xl font-bold text-starlight mt-1">{planet.name}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="btn-airlock p-1.5"
                  aria-label="Close sector drawer"
                >
                  <X size={16} />
                </button>
              </div>

              <p className="text-sm text-mist">{planet.description}</p>

              <div className="space-y-2.5 flex-1">
                {!sectorData ? (
                  <p className="font-mono text-xs text-mist" role="status">
                    Loading planet missions...
                  </p>
                ) : (
                  sectorData.levels?.map((lvl) => {
                    const done = lvl.status === "completed";
                    const unlocked = lvl.status !== "locked";
                    return (
                      <div
                        key={lvl.id}
                        className={`p-3 rounded-md border flex items-center justify-between gap-3 ${
                          done
                            ? "bg-emerald/10 border-emerald/30"
                            : unlocked
                            ? "bg-hull/80 border-solar/40"
                            : "bg-void/50 border-starlight/10 opacity-55"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {done ? (
                            <CheckCircle2 size={16} className="text-emerald shrink-0" />
                          ) : unlocked ? (
                            <Rocket size={16} className="text-solar-light shrink-0" />
                          ) : (
                            <Lock size={15} className="text-mist shrink-0" />
                          )}
                          <div className="min-w-0">
                            <p className="font-heading text-sm font-medium text-starlight truncate">
                              Level {lvl.level}: {cleanGameCopy(lvl.title)}
                            </p>
                            <p className="font-mono text-[11px] text-mist">
                              +{lvl.xp} XP · {lvl.coins} Coins
                            </p>
                          </div>
                        </div>
                        {unlocked && (
                          <Link
                            to={`/missions/${lvl.id}`}
                            className="btn-solar py-1 px-3 text-xs shrink-0"
                          >
                            {done ? "Replay" : "Play"}
                          </Link>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              <Link to={`/islands/${planet.id}`} className="btn-solar w-full py-2.5">
                <span>View Planet</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
