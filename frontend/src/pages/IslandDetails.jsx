import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { AlertCircle, ArrowLeft, Orbit } from "lucide-react";
import { PLANETS } from "../data/planets.js";
import IslandInfoPanel from "../components/IslandInfoPanel.jsx";
import LevelProgressionList from "../components/LevelProgressionList.jsx";
import { getIsland } from "../services/gameService.js";

export default function IslandDetails() {
  const { islandId } = useParams();
  const metadata = PLANETS.find((i) => i.id === islandId);
  const [published, setPublished] = useState(null);
  const [loadError, setLoadError] = useState("");

  const planet = metadata
    ? {
        ...published,
        ...metadata,
        totalLevels: published?.totalLevels ?? metadata.totalLevels,
        levels: published?.levels,
      }
    : null;

  useEffect(() => {
    let active = true;
    setPublished(null);
    setLoadError("");
    getIsland(islandId)
      .then((data) => {
        if (active) setPublished(data);
      })
      .catch((error) => {
        if (active) setLoadError(error.message);
      });
    return () => {
      active = false;
    };
  }, [islandId]);

  if (!planet) {
    return (
      <div className="hud-panel text-center py-12 px-6 max-w-lg mx-auto space-y-4">
        <AlertCircle size={40} className="mx-auto text-crimson" />
        <h2 className="display-title text-3xl text-starlight">Uncharted Coordinates</h2>
        <p className="font-mono text-xs text-mist">
          No planetary sector matching "{islandId}" appears on the Star Atlas.
        </p>
        <Link to="/map" className="btn-solar">
          <Orbit size={16} /> Return to 3D Star Atlas
        </Link>
      </div>
    );
  }

  const levelsWithStatus = published?.levels || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 text-xs font-mono">
        <Link to="/map" className="btn-airlock py-1.5 px-3 text-xs">
          <ArrowLeft size={14} /> Back to Star Map
        </Link>
        <span className="text-mist">/</span>
        <span className="text-starlight uppercase tracking-wider">{planet.name}</span>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] gap-6 items-start">
        <div className="lg:sticky lg:top-[calc(var(--navigation-height,72px)+1.5rem)]">
          <IslandInfoPanel island={planet} />
        </div>

        <div className="space-y-4 min-w-0">
          <header className="hud-panel p-5">
            <p className="telemetry-kicker text-solar-light">Levels</p>
            <h2 className="display-title text-2xl sm:text-3xl font-bold text-starlight mt-1">
              Coding Missions
            </h2>
            <p className="text-sm text-mist mt-1">
              Solve each level in order to unlock story clues, earn XP and coins, and advance to the next challenge.
            </p>
          </header>

          {loadError ? (
            <p role="alert" className="hud-panel p-5 text-crimson text-sm">
              {loadError}
            </p>
          ) : !published ? (
            <p role="status" className="hud-panel p-5 font-mono text-xs text-mist">
              Loading missions...
            </p>
          ) : (
            <LevelProgressionList levels={levelsWithStatus} />
          )}
        </div>
      </div>
    </div>
  );
}
