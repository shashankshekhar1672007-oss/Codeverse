import { motion } from "motion/react";
import MissionCard from "./MissionCard.jsx";

export default function LevelProgressionList({ levels = [] }) {
  if (!levels.length) {
    return (
      <p className="hud-panel p-6 text-sm text-mist">
        No missions have been published for this planet yet.
      </p>
    );
  }
  return (
    <ol className="grid gap-3.5 list-none p-0">
      {levels.map((l, idx) => (
        <motion.li
          key={l.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, delay: Math.min(idx * 0.035, 0.28) }}
        >
          <MissionCard mission={l} status={l.status} />
        </motion.li>
      ))}
    </ol>
  );
}
