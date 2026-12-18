import { Link } from "react-router-dom";
import { Orbit, Radar } from "lucide-react";

export default function TreasureHunt() {
  return (
    <section className="hud-panel hud-reticles max-w-lg mx-auto p-8 text-center space-y-4">
      <div className="w-12 h-12 mx-auto rounded-full bg-ion/15 border border-ion/40 text-ion flex items-center justify-center">
        <Radar size={22} aria-hidden="true" />
      </div>
      <p className="telemetry-kicker text-ion justify-center">Orbital Surface Scanner</p>
      <h1 className="display-title text-3xl font-bold text-starlight">Deep-Space Relic Scan</h1>
      <p className="text-sm text-mist">
        Surface artifact triangulation is awaiting backend scanner telemetry (`POST /api/missions/:id/find-object`).
      </p>
      <Link to="/map" className="btn-solar text-xs">
        <Orbit size={15} aria-hidden="true" /> Return to 3D Star Atlas
      </Link>
    </section>
  );
}
