import { useEffect, useState } from "react";
import { PLANETS } from "../data/planets.js";
import {
  ensurePlanetSnapshots,
  getPlanetSnapshot,
  subscribeSnapshots,
} from "../three/planetSnapshot.js";

/**
 * Static 3D planet preview rendered from the shared Three.js planetary pipeline,
 * with a radial CSS sphere fallback while textures warm or if WebGL is unavailable.
 */
export function PlanetThumbnail3D({ planet }) {
  const [src, setSrc] = useState(() => getPlanetSnapshot(planet.id));

  useEffect(() => {
    const cached = getPlanetSnapshot(planet.id);
    if (cached) {
      setSrc(cached);
      return undefined;
    }
    const unsubscribe = subscribeSnapshots(() => {
      const next = getPlanetSnapshot(planet.id);
      if (next) setSrc(next);
    });
    ensurePlanetSnapshots(PLANETS);
    return unsubscribe;
  }, [planet.id]);

  if (src) {
    return (
      <div className="flex justify-center py-0.5">
        <img
          src={src}
          alt={planet.name}
          draggable={false}
          className="h-28 w-full object-contain pointer-events-none select-none"
        />
      </div>
    );
  }

  return (
    <div className="flex justify-center py-2">
      <div
        className="w-20 h-20 rounded-full relative flex items-center justify-center"
        style={{
          background: `radial-gradient(circle at 32% 30%, ${planet.visual.palette[0]}, ${planet.visual.palette[1]} 70%, #05070d 100%)`,
          boxShadow: `0 0 24px -6px ${planet.visual.atmosphere}`,
        }}
      >
        {planet.visual.hasRings && (
          <span
            aria-hidden="true"
            className="absolute w-32 h-7 rounded-full border-2 pointer-events-none"
            style={{
              borderColor: `${planet.visual.ringColor}88`,
              transform: "rotate(-18deg) rotateX(68deg)",
            }}
          />
        )}
      </div>
    </div>
  );
}
