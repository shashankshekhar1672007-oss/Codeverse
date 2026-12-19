import { ArrowDown, ArrowRight, Code2, Compass, Crown, Orbit, Radio, Rocket, Terminal, Users } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ExpeditionAtlas } from "../components/ExpeditionAtlas.jsx";
import { Planet3D } from "../components/Planet3D.jsx";
import { AVATARS } from "../data/avatars.js";
import { useAuth } from "../hooks/useAuth.js";

// Unique 11th celestial body dedicated to the Codeverse hero (distinct from all 10 sector planets)
const HERO_PLANET = {
  id: "codeverse-horizon-prime",
  name: "Horizon Prime",
  order: 77,
  visual: {
    palette: ["#1e3a8a", "#070b1a", "#38bdf8", "#fbbf24"],
    atmosphere: "#38bdf8",
    style: "horizon",
    hasRings: true,
    ringColor: "#fde68a",
    tilt: 0.34,
    moons: 2,
    axialSpeed: 0.0021,
  },
};

const protocolSteps = [
  {
    icon: Terminal,
    step: "01",
    accent: "from-ion/60 to-transparent",
    iconStyle: "text-ion border-ion/35",
    title: "Pick a Planet",
    detail: "Choose a DSA topic, read the mission brief, and review the sample test cases.",
  },
  {
    icon: Code2,
    step: "02",
    accent: "from-solar/60 to-transparent",
    iconStyle: "text-solar-light border-solar/35",
    title: "Write & Run Code",
    detail: "Solve the challenge in C, C++17, Python 3, or Java using our built-in code editor.",
  },
  {
    icon: Radio,
    step: "03",
    accent: "from-emerald/60 to-transparent",
    iconStyle: "text-emerald border-emerald/35",
    title: "Earn XP & Unlock Gear",
    detail: "Pass hidden tests to unlock the next level, solve logic puzzles, and upgrade your explorer.",
  },
];

const ranks = [
  {
    icon: Compass,
    step: "01",
    tier: "TIER I · CORE SECTORS",
    accent: "from-ion/60 to-transparent",
    iconStyle: "text-ion border-ion/35",
    title: "Cadet",
    detail: "Start with Arrays, Strings, and Linked Lists across inner sectors to build your foundations.",
  },
  {
    icon: Rocket,
    step: "02",
    tier: "TIER II · DEEP ORBIT",
    accent: "from-solar/60 to-transparent",
    iconStyle: "text-solar-light border-solar/35",
    title: "Navigator",
    detail: "Tackle Stacks, Queues, Sorting, Searching, and Recursion to unlock mid-rim worlds.",
  },
  {
    icon: Crown,
    step: "03",
    tier: "TIER III · OUTER RIM",
    accent: "from-emerald/60 to-transparent",
    iconStyle: "text-emerald border-emerald/35",
    title: "Commander",
    detail: "Master Trees, Graphs, and Dynamic Programming to claim every Sector Bonus.",
  },
];

export default function Landing() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="relative">
      {/* Full-Viewport Hero with Dedicated 3D Revolving Planet */}
      <section
        className={`relative isolate flex flex-col items-center justify-center overflow-hidden border-b border-starlight/10 px-4 sm:px-8 ${
          isAuthenticated
            ? "min-h-[calc(100svh-var(--navigation-height,4rem))] py-16"
            : "min-h-[100svh] pt-24 pb-16"
        }`}
      >
        {/* Deep-Space Layered Nebula Backdrop (transparent so SpaceBackground stars shine cleanly) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background: [
              "radial-gradient(ellipse 68% 58% at 50% 48%, rgba(56, 189, 248, 0.17) 0%, rgba(30, 58, 138, 0.14) 36%, transparent 72%)",
              "radial-gradient(ellipse 46% 36% at 22% 26%, rgba(251, 191, 36, 0.11) 0%, transparent 68%)",
              "radial-gradient(ellipse 52% 42% at 80% 74%, rgba(99, 102, 241, 0.15) 0%, transparent 70%)",
              "linear-gradient(128deg, rgba(5, 7, 13, 0.22) 0%, rgba(12, 20, 42, 0.28) 48%, rgba(5, 7, 13, 0.35) 100%)",
            ].join(", "),
          }}
        />

        {/* Subtle Astrometric Orbital Arcs */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 z-0 w-full h-full opacity-[0.14]"
        >
          <circle cx="600" cy="400" r="310" fill="none" stroke="rgba(148, 163, 184, 0.45)" strokeWidth="0.8" strokeDasharray="4 10" />
          <circle cx="600" cy="400" r="440" fill="none" stroke="rgba(56, 189, 248, 0.35)" strokeWidth="0.7" />
          <line x1="80" y1="400" x2="1120" y2="400" stroke="rgba(148, 163, 184, 0.2)" strokeWidth="0.6" />
        </svg>

        {/* Revolving 3D Planet full-bleed behind the Hero Typography (zero box clipping) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
        >
          <div className="w-full h-full opacity-100">
            <Planet3D
              planet={HERO_PLANET}
              fill
              highRes
              showMoons
              interactive={false}
            />
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(5,7,13,0.04) 0%, rgba(5,7,13,0.22) 58%, rgba(5,7,13,0.42) 100%)",
            }}
          />
        </div>

        {/* Clean Full-Width Centered Hero Typography & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative z-20 w-full max-w-6xl mx-auto text-center space-y-6"
        >
          <p className="font-mono text-xs sm:text-sm tracking-[0.42em] uppercase text-solar-light">
            Explore · Code · Ascend
          </p>

          <h1 className="display-title text-[16vw] sm:text-8xl lg:text-[9rem] font-extrabold tracking-[0.14em] text-starlight drop-shadow-[0_10px_40px_rgba(0,0,0,0.85)]">
            CODEVERSE
          </h1>

          <div className="flex items-center justify-center gap-4 sm:gap-6 max-w-3xl mx-auto font-mono text-xs sm:text-sm uppercase tracking-[0.34em] text-starlight/85">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-starlight/35" />
            <span className="shrink-0">Universe of Coding</span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-starlight/35" />
          </div>

          <p className="font-heading font-medium tracking-wide max-w-2xl mx-auto text-base sm:text-lg text-starlight/90 leading-relaxed pt-1">
            Code your way across 10 worlds, beat boss levels, and upgrade your explorer.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <Link to={isAuthenticated ? "/map" : "/register"} className="btn-solar px-7 py-3 text-sm">
              <Orbit size={16} aria-hidden="true" />
              <span>{isAuthenticated ? "Open Star Map" : "Get Started"}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a href="#planetary-atlas" className="btn-orbit-pill px-7 py-3 text-sm">
              <span>Preview Planets</span>
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* Section 01: Interactive Planetary Atlas */}
      <section id="planetary-atlas" className="max-w-[92rem] mx-auto px-4 sm:px-8 py-20 space-y-10">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-starlight/10 pb-6">
          <div className="space-y-2 max-w-2xl">
            <p className="telemetry-kicker text-solar-light">01 // Star Map Preview</p>
            <h2 className="display-title text-4xl sm:text-6xl font-bold text-starlight">
              Explore Ten Worlds
            </h2>
            <p className="text-mist text-base">
              Each planet focuses on a key DSA topic. Pick a world to inspect its orbit.
            </p>
          </div>
          <Link to="/map" className="btn-solar">
            <span>Open Star Map</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </header>

        <ExpeditionAtlas />
      </section>

      {/* Section 02: Simplified Modern Flight Protocol */}
      <section id="mission-loop" className="border-y border-starlight/10 bg-cosmos/40 py-20">
        <div className="max-w-[92rem] mx-auto px-4 sm:px-8 space-y-10">
          <header className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="telemetry-kicker text-ion">02 // How It Works</p>
              <h2 className="display-title text-4xl sm:text-5xl font-bold text-starlight">
                Code, Solve & Level Up
              </h2>
            </div>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded bg-void/70 border border-starlight/10 font-mono text-xs text-mist">
              <span className="w-1.5 h-1.5 rounded-sm bg-emerald" />
              <span>LANGUAGES: C · C++17 · PYTHON 3 · JAVA</span>
            </div>
          </header>

          <ol className="grid md:grid-cols-3 gap-5">
            {protocolSteps.map(({ icon: Icon, step, accent, iconStyle, title, detail }) => (
              <li
                key={step}
                className="hud-panel p-6 relative overflow-hidden flex flex-col justify-between gap-6 group hover:border-starlight/25 transition-all"
              >
                <div className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${accent}`} />
                <div className="flex items-start justify-between gap-4">
                  <span className={`w-11 h-11 rounded-lg bg-hull-light border flex items-center justify-center ${iconStyle}`}>
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="display-title text-4xl font-extrabold text-starlight/10 group-hover:text-starlight/20 transition-colors">
                    {step}
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading font-semibold text-xl text-starlight">{title}</h3>
                  <p className="text-sm text-mist leading-relaxed">{detail}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="relative h-44 sm:h-56 rounded-xl overflow-hidden border border-starlight/10">
            <img
              src="/assets/scenes/observatory-hero.jpg"
              alt="Deep-space astronomical observatory dome overlooking a spiral galaxy"
              className="w-full h-full object-cover object-center opacity-70"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void via-void/65 to-void/35" />
            <div className="absolute inset-0 flex flex-wrap items-end justify-between gap-4 p-6 sm:p-8">
              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-ion">
                  Built-in Code Compiler
                </p>
                <p className="font-heading text-lg sm:text-xl font-semibold text-starlight">
                  Run and test real code across 10 planets, 240 missions, and 120 logic puzzles.
                </p>
              </div>
              <Link to="/map" className="btn-orbit-pill py-2 px-5 text-xs shrink-0">
                <span>Start Coding</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03: Space Explorers (4 Featured Tiers of 10 Total) */}
      <section id="crew-loadout" className="max-w-[92rem] mx-auto px-4 sm:px-8 py-20 space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="telemetry-kicker text-solar-light">03 // Space Explorers</p>
            <h2 className="display-title text-4xl sm:text-5xl font-bold text-starlight">
              Choose Your Space Explorer
            </h2>
            <p className="text-mist">
              Preview 4 of our 10 explorer tiers. Equip stronger suits and customize frames, backdrops, badges, and drones.
            </p>
          </div>
          <Link to="/avatar" className="btn-airlock">
            <Users size={15} aria-hidden="true" />
            <span>See All 10 Explorers</span>
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {AVATARS.slice(0, 4).map((explorer) => (
            <article
              key={explorer.id}
              className="hud-panel overflow-hidden group hover:border-solar/45 transition-all flex flex-col"
            >
              <div className="aspect-square overflow-hidden bg-void relative">
                <img
                  src={explorer.src}
                  alt={explorer.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent" />
                <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-void/85 border border-starlight/15 text-ion">
                    {explorer.callsign}
                  </span>
                  <span
                    className="font-mono text-[10px] px-2 py-0.5 rounded bg-void/85 border"
                    style={{ color: explorer.tierColor, borderColor: `${explorer.tierColor}55` }}
                  >
                    {explorer.tier}
                  </span>
                </div>
              </div>
              <div className="p-4 space-y-1.5 flex-1">
                <h3 className="font-heading font-semibold text-lg text-starlight">{explorer.name}</h3>
                <p
                  className="font-mono text-xs uppercase tracking-wider"
                  style={{ color: explorer.tierColor }}
                >
                  {explorer.role}
                </p>
                <p className="text-xs text-mist leading-relaxed">{explorer.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 04: Rank Progression (aligned with Sections 01–03) */}
      <section id="rank-progression" className="border-t border-starlight/10 bg-cosmos/40 py-20">
        <div className="max-w-[92rem] mx-auto px-4 sm:px-8 space-y-10">
          <header className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="telemetry-kicker text-solar-light">04 // Rank Up</p>
              <h2 className="display-title text-4xl sm:text-5xl font-bold text-starlight">
                Ascend Through Codeverse
              </h2>
              <p className="text-mist">
                Every solved mission earns XP, Star Credits, and explorer rank badges across the galaxy.
              </p>
            </div>
            <Link to={isAuthenticated ? "/profile" : "/register"} className="btn-solar">
              <span>{isAuthenticated ? "Open Profile" : "Create Free Account"}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </header>

          <div className="grid md:grid-cols-3 gap-5">
            {ranks.map(({ icon: Icon, step, tier, accent, iconStyle, title, detail }) => (
              <article
                key={step}
                className="hud-panel p-6 relative overflow-hidden flex flex-col justify-between gap-6 group hover:border-starlight/25 transition-all"
              >
                <div className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${accent}`} />
                <div className="flex items-start justify-between gap-4">
                  <span className={`w-11 h-11 rounded-lg bg-hull-light border flex items-center justify-center ${iconStyle}`}>
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="display-title text-4xl font-extrabold text-starlight/10 group-hover:text-starlight/20 transition-colors">
                    {step}
                  </span>
                </div>
                <div className="space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ion">{tier}</p>
                  <h3 className="font-heading font-semibold text-xl text-starlight">{title}</h3>
                  <p className="text-sm text-mist leading-relaxed">{detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
