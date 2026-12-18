import { Code2, Github, Orbit } from "lucide-react";
import { Link } from "react-router-dom";
import { CodeverseBrand } from "./CodeverseBrand.jsx";
import { useAuth } from "../hooks/useAuth.js";

const LANGUAGES = ["C", "C++17", "Python 3", "Java"];

const AUTH_NAV = [
  { to: "/map", label: "Star Map" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/puzzles", label: "Puzzles" },
  { to: "/avatar", label: "Explorers" },
];

const AUTH_GEAR = [
  { to: "/shop", label: "Gear Shop" },
  { to: "/achievements", label: "Badges" },
  { to: "/profile", label: "Profile" },
];

const PUBLIC_NAV = [
  { href: "/#planetary-atlas", label: "10 Star Worlds" },
  { href: "/#mission-loop", label: "How It Works" },
  { href: "/#crew-loadout", label: "Space Explorers" },
  { href: "/#rank-progression", label: "Rank Progression" },
];

const PUBLIC_ACCOUNT = [
  { to: "/login", label: "Sign In" },
  { to: "/register", label: "Create Account" },
  { to: "/map", label: "Enter Star Map" },
];

export function Footer({ compact = false }) {
  const { isAuthenticated } = useAuth();
  const year = new Date().getFullYear();

  if (compact) {
    return (
      <footer className="border-t border-starlight/10 bg-void/90 py-3.5 px-4 sm:px-8">
        <div className="max-w-[92rem] mx-auto flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mist/75">
          <span>Codeverse · Universe of Coding</span>
          <span className="text-mist/60">10 Sectors · 87 Missions · 60 Puzzles</span>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-starlight/10 bg-void/95 backdrop-blur-md">
      <div className="max-w-[92rem] mx-auto px-4 sm:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-starlight/10">
          {/* Brand summary */}
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-block no-underline">
              <CodeverseBrand subtitle />
            </Link>
            <p className="text-sm text-mist leading-relaxed max-w-md">
              An interactive 3D space-exploration game for mastering data structures and algorithms
              across ten planetary worlds.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-hull/60 border border-starlight/10 font-mono text-[11px] text-mist">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald shadow-[0_0_8px_rgb(var(--c-emerald))]" />
              <span>10 Star Sectors · 87 Missions · 60 Puzzles</span>
            </div>
          </div>

          {/* Primary Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-starlight/90">
              Explore
            </h3>
            <ul className="space-y-2 text-sm">
              {isAuthenticated
                ? AUTH_NAV.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to} className="text-mist hover:text-starlight transition-colors no-underline">
                        {item.label}
                      </Link>
                    </li>
                  ))
                : PUBLIC_NAV.map((item) => (
                    <li key={item.href}>
                      <a href={item.href} className="text-mist hover:text-starlight transition-colors no-underline">
                        {item.label}
                      </a>
                    </li>
                  ))}
            </ul>
          </div>

          {/* Account & Progression */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-starlight/90">
              {isAuthenticated ? "Expedition" : "Account"}
            </h3>
            <ul className="space-y-2 text-sm">
              {(isAuthenticated ? AUTH_GEAR : PUBLIC_ACCOUNT).map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-mist hover:text-starlight transition-colors no-underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Supported Runtimes */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-starlight/90">
              Compiler Runtimes
            </h3>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((lang) => (
                <span
                  key={lang}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-hull/70 border border-starlight/10 font-mono text-xs text-starlight/90"
                >
                  <Code2 size={12} className="text-ion" aria-hidden="true" />
                  {lang}
                </span>
              ))}
            </div>
            <p className="text-xs text-mist/80 leading-relaxed pt-1">
              Server-isolated Judge0 execution with hidden test suites and atomic XP rewards.
            </p>
          </div>
        </div>

        {/* Bottom Copyright & Meta Row */}
        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-mist/75">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono">
            <span>© {year} Codeverse</span>
            <span className="text-starlight/25" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Orbit size={12} className="text-solar-light" aria-hidden="true" />
              Explore · Code · Ascend
            </span>
          </div>

          <a
            href="https://github.com/shashankshekhar1672007-oss/Codeverse"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-mist hover:text-starlight transition-colors no-underline"
          >
            <Github size={14} aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
