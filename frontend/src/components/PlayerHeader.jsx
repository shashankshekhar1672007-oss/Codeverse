import { Link } from "react-router-dom";
import { LogOut, Orbit } from "lucide-react";
import { useAuth } from "../hooks/useAuth.js";
import { useProgression } from "../game/progression.js";
import AvatarPreview from "./AvatarPreview.jsx";
import CoinDisplay from "./CoinDisplay.jsx";
import XPBar from "./XPBar.jsx";
import { getRankProgress } from "../game/rankProgress.js";

export default function PlayerHeader() {
  const { user, isDemo, logout } = useAuth();
  const overall = useProgression();

  if (!user) return null;

  const { xp, level, xpToNext } = getRankProgress(user.xp);
  const coins = user.coins || 0;

  return (
    <div className="border-t border-starlight/10 bg-void/70 backdrop-blur-md">
      <div className="max-w-[92rem] mx-auto px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link to="/profile" title="Open Profile" className="no-underline">
            <AvatarPreview avatar={user.avatar} size={34} />
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <div className="flex items-center gap-2">
              <Link
                to="/profile"
                className="font-heading font-semibold text-sm text-starlight hover:text-solar-light no-underline leading-none"
              >
                {user.username}
              </Link>
              {isDemo && (
                <span className="font-mono text-[9px] uppercase tracking-widest px-1.5 py-0.5 rounded bg-ion/15 border border-ion/40 text-ion">
                  Demo Explorer
                </span>
              )}
            </div>
            <XPBar xp={xp} xpToNext={xpToNext} level={level} compact />
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-5 text-xs">
          <div
            className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-hull/75 border border-starlight/10"
            title="Sectors Charted"
          >
            <Orbit size={14} className="text-ion shrink-0" aria-hidden="true" />
            <span className="font-mono text-starlight">
              {overall.completedIslands}/{overall.totalIslands} Planets
            </span>
            <span className="text-mist font-mono">
              ({overall.completedCases}/{overall.totalCases} missions)
            </span>
          </div>

          <CoinDisplay coins={coins} size={15} className="text-xs" />

          <button
            type="button"
            onClick={logout}
            className="btn-airlock py-1 px-2.5 text-xs text-mist hover:text-crimson hover:border-crimson/40"
            title="Sign Out"
          >
            <LogOut size={13} aria-hidden="true" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
}
