import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Award, CheckCircle2, Flame, Radio, Sparkles, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import CoinDisplay from "./CoinDisplay.jsx";
import { GamePopup } from "./GamePopup.jsx";
import { StarRating } from "./StarRating.jsx";
import { presentAchievement } from "../data/cosmicAchievements.js";
import { soundFx } from "../utils/soundFx.js";

const BURST_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

function AnimatedCount({ value, prefix = "" }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const target = Number(value) || 0;
    if (target <= 0) {
      setDisplay(0);
      return undefined;
    }
    let frameId;
    const duration = 650;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) frameId = requestAnimationFrame(tick);
    }
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return (
    <span>
      {prefix}
      {display}
    </span>
  );
}

export function MissionClearModal({ open, onClose, mission, planet, rewards }) {
  useEffect(() => {
    if (open && rewards) soundFx.fanfare();
  }, [open, rewards]);

  if (!rewards) return null;

  return (
    <GamePopup
      open={open}
      onClose={onClose}
      accent="emerald"
      maxWidth="max-w-lg"
      ariaLabel="Level cleared"
    >
      <div className="text-center space-y-5">
        {/* Animated Halo Trophy & Starlight Particle Burst */}
        <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
          {BURST_ANGLES.map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const tx = Math.round(Math.cos(rad) * 44);
            const ty = Math.round(Math.sin(rad) * 44);
            return (
              <motion.span
                key={deg}
                initial={{ x: 0, y: 0, scale: 0, opacity: 0.95 }}
                animate={{ x: tx, y: ty, scale: [0, 1.2, 0], opacity: [0.95, 1, 0] }}
                transition={{ duration: 0.85, delay: 0.06 + idx * 0.02, ease: "easeOut" }}
                className={`absolute w-1.5 h-1.5 rounded-full ${idx % 2 === 0 ? "bg-emerald" : "bg-solar-light"}`}
                aria-hidden="true"
              />
            );
          })}
          <motion.span
            initial={{ scale: 0.6, opacity: 0.7 }}
            animate={{ scale: [1, 1.35, 1], opacity: [0.55, 0, 0.55] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-2 rounded-full border border-emerald/60"
            aria-hidden="true"
          />
          <motion.div
            initial={{ scale: 0, rotate: -18 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 18 }}
            className="relative w-16 h-16 rounded-2xl bg-emerald/15 border border-emerald/60 text-emerald flex items-center justify-center shadow-[0_0_28px_-4px_rgba(16,185,129,0.65)]"
          >
            <Trophy size={30} aria-hidden="true" />
          </motion.div>
        </div>

        <div className="space-y-1.5">
          <p className="telemetry-kicker text-emerald justify-center">
            <CheckCircle2 size={14} aria-hidden="true" /> All Tests Passed
          </p>
          <h2 className="display-title text-4xl sm:text-5xl font-bold text-starlight">
            Level Cleared!
          </h2>
          <p className="text-sm text-mist">
            {planet.name} · Level {mission.level}
          </p>
          {rewards.stars > 0 && (
            <div className="pt-1 flex justify-center">
              <StarRating stars={rewards.stars} size={22} />
            </div>
          )}
        </div>

        {/* Reward Summary with animated roll-up */}
        {rewards.firstCompletion ? (
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-3">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
                className="p-3.5 rounded-xl bg-void/75 border border-ion/35 space-y-1"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-mist block">Experience</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xl font-bold text-ion">
                  <Sparkles size={17} aria-hidden="true" /> <AnimatedCount value={rewards.xp} prefix="+" /> XP
                </span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14 }}
                className="p-3.5 rounded-xl bg-void/75 border border-solar/40 space-y-1"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-mist block">Star Credits</span>
                <div className="flex justify-center">
                  <CoinDisplay coins={rewards.coins} size={19} className="text-xl" />
                </div>
              </motion.div>
            </div>
            {rewards.droneBonus > 0 && (
              <p className="font-mono text-[11px] text-ion">
                Includes +{rewards.droneBonus} Star Credits from your equipped Space Drone!
              </p>
            )}
          </div>
        ) : (
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald/15 border border-emerald/40 font-mono text-xs text-emerald">
            <CheckCircle2 size={14} aria-hidden="true" />
            <span>Replay Complete</span>
          </div>
        )}

        {/* Daily Streak Bonus */}
        {rewards.dailyBonus && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.18 }}
            className="p-3.5 rounded-xl bg-ion/10 border border-ion/40 text-left flex items-center justify-between gap-3"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-ion flex items-center gap-1">
                <Flame size={12} aria-hidden="true" /> Daily Challenge Bonus!
              </p>
              <p className="font-heading font-semibold text-sm text-starlight">
                {rewards.dailyBonus.streak} Day Streak ({rewards.dailyBonus.multiplier}x)
              </p>
            </div>
            <CoinDisplay coins={rewards.dailyBonus.bonusCoins} size={16} />
          </motion.div>
        )}

        {/* Sector Bonus Banner */}
        {rewards.sectorBonus && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="p-3.5 rounded-xl bg-solar/15 border border-solar/50 text-left flex items-center justify-between gap-3"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-solar-light">
                Planet Cleared · Bonus!
              </p>
              <p className="font-heading font-semibold text-sm text-starlight">
                {planet.name} Completed
              </p>
            </div>
            <div className="font-mono text-xs text-right text-solar-light">
              <div>+{rewards.sectorBonus.xp} XP</div>
              <div>+{rewards.sectorBonus.coins} Coins</div>
            </div>
          </motion.div>
        )}

        {/* Badges Unlocked */}
        {rewards.achievements?.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="p-3.5 rounded-xl bg-solar/10 border border-solar/35 text-left space-y-1.5"
          >
            <p className="font-mono text-[10px] uppercase tracking-widest text-solar-light">
              Badge Unlocked
            </p>
            <div className="flex flex-wrap gap-2">
              {rewards.achievements.map((raw) => {
                const badge = presentAchievement(raw);
                return (
                  <span
                    key={badge.key}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-void/80 border border-solar/40 font-heading text-xs text-starlight"
                  >
                    <Award size={13} className="text-solar-light" aria-hidden="true" />
                    {badge.name}
                  </span>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Puzzle Milestone Banner */}
        {rewards.puzzleMilestone && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28 }}
            className="p-3.5 rounded-xl bg-ion/10 border border-ion/35 flex items-center justify-between gap-3 text-left"
          >
            <div>
              <p className="font-heading font-semibold text-sm text-starlight flex items-center gap-1.5">
                <Radio size={14} className="text-ion" aria-hidden="true" />
                New Puzzle Unlocked!
              </p>
              <p className="text-xs text-mist">Play it now in Puzzles for bonus coins.</p>
            </div>
            <Link to="/puzzles" onClick={onClose} className="btn-airlock py-1.5 px-3 text-xs shrink-0">
              Play
            </Link>
          </motion.div>
        )}

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {mission.nextMissionId ? (
            <Link
              to={`/missions/${mission.nextMissionId}`}
              onClick={onClose}
              className="btn-solar px-6 py-2.5 text-sm"
            >
              <span>Next Level ({mission.level + 1})</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ) : (
            <Link
              to={`/islands/${mission.islandId}`}
              onClick={onClose}
              className="btn-solar px-6 py-2.5 text-sm"
            >
              <span>Back to {planet.name}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
          <button type="button" onClick={onClose} className="btn-airlock px-4 py-2.5 text-xs">
            Close
          </button>
        </div>
      </div>
    </GamePopup>
  );
}
