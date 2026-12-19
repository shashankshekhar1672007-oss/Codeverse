import { useLayoutEffect, useRef, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { motion } from "motion/react";
import { Award, LogOut, Orbit, Radio, ShoppingBag, User, Users, Volume2, VolumeX } from "lucide-react";
import { useAuth } from "../hooks/useAuth.js";
import { CodeverseBrand } from "./CodeverseBrand.jsx";
import { isSoundMuted, setSoundMuted, soundFx } from "../utils/soundFx.js";

const links = [
  { to: "/map", label: "Star Map", Icon: Orbit },
  { to: "/puzzles", label: "Puzzles", Icon: Radio },
  { to: "/avatar", label: "Explorers", Icon: Users },
  { to: "/shop", label: "Gear Shop", Icon: ShoppingBag },
  { to: "/achievements", label: "Badges", Icon: Award },
  { to: "/profile", label: "Profile", Icon: User },
];

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const [muted, setMuted] = useState(() => isSoundMuted());
  const headerRef = useRef(null);

  function toggleAudio() {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
    if (!next) soundFx.coin();
  }

  useLayoutEffect(() => {
    const root = document.documentElement;
    const updateHeight = () => {
      if (headerRef.current) {
        root.style.setProperty("--navigation-height", `${headerRef.current.getBoundingClientRect().height}px`);
      }
    };
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    if (headerRef.current) observer.observe(headerRef.current);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--navigation-height");
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-void/80 backdrop-blur-xl border-b border-starlight/10"
    >
      <nav className="max-w-[92rem] mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4" aria-label="Main">
        <Link to="/" className="no-underline shrink-0">
          <CodeverseBrand subtitle />
        </Link>

        {isAuthenticated ? (
          <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto cosmic-scroll">
            {links.map(({ to, label, Icon }) => (
              <NavLink
                key={to}
                aria-label={label}
                to={to}
                className={({ isActive }) =>
                  `relative inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md font-heading text-xs sm:text-sm no-underline whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-solar-light"
                      : "text-mist hover:text-starlight hover:bg-hull/60"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-md bg-solar/15 border border-solar/45 shadow-[0_0_16px_-4px_rgba(245,158,11,0.4)] -z-10"
                        aria-hidden="true"
                      />
                    )}
                    <Icon size={15} aria-hidden="true" />
                    <span className="hidden lg:inline">{label}</span>
                  </>
                )}
              </NavLink>
            ))}
            <span className="hidden sm:block h-4 w-px bg-starlight/10 mx-1" aria-hidden="true" />
            <button
              type="button"
              data-mute-toggle="true"
              onClick={toggleAudio}
              aria-label={muted ? "Unmute sound effects" : "Mute sound effects"}
              title={muted ? "Unmute sound" : "Mute sound"}
              className="inline-flex items-center justify-center px-2 py-1.5 rounded-md text-mist hover:text-ion hover:bg-hull/60 border border-transparent transition-all"
            >
              {muted ? <VolumeX size={15} aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={logout}
              aria-label="Sign Out"
              title="Sign Out"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md font-heading text-xs sm:text-sm text-mist hover:text-crimson hover:bg-crimson/10 border border-transparent transition-all whitespace-nowrap"
            >
              <LogOut size={15} aria-hidden="true" />
              <span className="hidden xl:inline">Sign Out</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2.5">
            <Link to="/login" className="btn-airlock py-1.5 px-3.5 text-xs sm:text-sm">
              Sign In
            </Link>
            <Link to="/register" className="btn-solar py-1.5 px-4 text-xs sm:text-sm">
              Get Started
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
