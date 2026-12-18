import { Link } from "react-router-dom";
import { AlertTriangle, Orbit } from "lucide-react";

export default function NotFound() {
  return (
    <section className="hud-panel hud-reticles max-w-lg mx-auto p-8 text-center space-y-4 my-12">
      <div className="w-12 h-12 mx-auto rounded-full bg-solar/15 border border-solar/40 text-solar-light flex items-center justify-center">
        <AlertTriangle size={22} aria-hidden="true" />
      </div>
      <p className="telemetry-kicker text-solar-light justify-center">Navigation Error · 404</p>
      <h1 className="display-title text-4xl font-bold text-starlight">Uncharted Void</h1>
      <p className="text-sm text-mist">These sector coordinates do not exist in the Horizon Star Chart.</p>
      <Link to="/map" className="btn-solar text-xs">
        <Orbit size={15} aria-hidden="true" /> Return to 3D Star Atlas
      </Link>
    </section>
  );
}
